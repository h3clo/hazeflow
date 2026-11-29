import {studyChartData as lifeStudyChartData} from './life-charts.js';
import {lifeCheckin,waterProgress,lifeScaleText} from './life-checkin.js';
import {createFieldAutosave} from './autosave-fields.js';
import {readBackupState,assertBackupIdle,assertBackupOwner,assertBackupFileSize,resolveImportMode,importCommitOutcome,withImportedPhotos} from './backup-state.js';
import {createReminders} from './reminders-ui.js';
import {readReminderSettings} from './foreground-reminders.js';
import {createNativeLocalReminders} from './native-local-reminders.js';
import {mergeDuringSave} from './record-merge.js';
import {openSyncJournal} from './sync-journal-store.js';
import {recordStorage} from './storage-runtime.js';
import {healthPanel,healthDayStrip,workoutHealthCard,hasFullHealthMeasurement,watchGuide,createHealthFlow} from './health-ui.js';
import {workoutLibrary,appendWorkoutSelection} from './workout-library.js';
import {installRestTimer,shouldKeepRestTimer,captureRestAfterSave,readSetDoneMap,pruneSetDoneMap,shiftSetDoneMarks,changedWorkoutLogIds,formatRestClock} from './rest-timer.js';
import {appendWorkoutRest,mergeWorkoutRests,averageRestSeconds} from './workout-rests.js';
import {exerciseGuide} from './exercise-guide.js';
import {recentMeals,reuseMealDraft} from './meal-reuse.js';
import {replaceFavorite,removeUnchangedFavorite} from './favorite-edit.js';
import {readFavoriteDays,recommendedFavorites,favoriteMatchesDay} from './favorite-days.js';
import {normalizeVideoUrl,recentVideoFavorites,markVideoOpened,videoFavoriteCount} from './favorite-videos.js';
import {searchDiaries,diaryExcerpt} from './diary-search.js';
import {userMessage} from './user-message.js';
import {moneyEditEntry} from './money-edit.js';
import {installChartTooltips} from './chart-tooltips.js';
import {shoppingOrderLabel} from './shopping-classification.js';
import {assertRecordUnchanged,assertActivityEditSafe,removeUnchangedLog,removeUnchangedItem,removeUnchangedAssetAccount,linkHealthWorkout,promotePaintedHealth,paintedHealthLink} from './record-edit.js';
import {createTaxPaymentFlow} from './tax-payment-ui.js';
import {createTaxFlow} from './tax-ui.js';
import {applyShoppingRefresh} from './shopping-table.js';
import {incomeView,createIncomeFlow} from './income-ui.js';
import {bodyCharts,expenseChart,expenseCategoryChart} from './life-charts.js';
import {studyView,studyEntryLabel} from './study-ui.js';
import {createStudyFlow} from './study-flow.js';
import {localImportPayload} from './local-import.js';
import {purchasePanel} from './purchase-analysis.js';
import {nutritionFields,nutritionValues,nutritionText,readNutrition,nutritionKeys,scaleNutrition,parseNutritionLabel} from './nutrition.js';
import {paymentSplitFields,paymentSplitRow,readPaymentSplits} from './payment-splits.js';
import {shoppingPlatforms,shoppingSuggestion,duplicateOrder,crossSourceOrderCandidates,shoppingLinkSnapshot,linkShoppingOrder} from './shopping-import.js';
import {restoreCaptureDrafts,serializeCaptureDrafts} from './capture-drafts.js';
import {classifyActivity} from './activity-classify.js';
import {muscleMap,muscleLabels,muscleDetails,selectedMuscleSummary,isExpectedMuscle} from './muscle-map.js';
import {muscleNames,readWorkoutFeedback,feelingMusclesState,unionFeelingMuscles} from './workout-feedback.js';
import {exerciseMuscles,strengthCalories,saveFitnessProfile} from './fitness.js';
import {fitnessPanel} from './fitness-ui.js';
import {weekTimeline} from './week-review.js';
import {menuGroups,groupForView,groupDestination} from './navigation.js';
import {renderTossDaily} from './toss-daily-ui.js';
import {cachedPortfolio} from './toss-cache.js';
import {installSelectUI} from './select-ui.js';
import {setupNative} from './native-app.js';
import {isGoalTask,planTasks} from './planning.js';
import {reminderListState} from './reminders.js';
import {holdingMarkets,validHolding,holdingSymbol,netChartPoints,coinQuotes,mountMarketChart} from './investments.js';
import {whiteboardTasks} from './whiteboard.js';
import {assetTypes,assetSummary,assetTimeline,saveAssetSnapshot} from './assets.js';
import {dayCloseSummary,addTomorrowReminder,updateTomorrowReminder} from './day-close.js';
import {createPhotoPicker} from './photo-picker.js';
import {readAndReviewPhoto} from './photo-review.js';
import {mealExpense,setMealExpense,unlinkMealExpense,expenseForMeal,linkMealToExpense} from './meal-money.js';
import {journalDraft,applyOpenedJournalDraft,assertSameDiary,toggleDiaryClosed} from './journal.js';
import {renderedOriginal,applyShownFlag,applyShownClose,draftContext,originalAttribute,shownStatusAttribute,applyShownEventAction,applyShownRoutineAction,shownCheckedAttribute,applyShownRoutineStep,assertSamePhotos} from './screen-guard.js';
import {moneyCategory,moneyScopes,moneyScope,moneyTypes,validMoney,parseMoney,moneyText,monthMoney,moneyCSV,parseMoneyCSV,planMoneyImport} from './money.js';
import {diagnoseMoneyLogs,moneyDiagnoseReportHtml} from './money-diagnose.js';
import {previewBankCsv,bankCsvDuplicateCandidates,bankCsvPreviewHtml,decodeCsvBytes,decodeCsvText} from './bank-csv-preview.js';
import {bodyFields,bodyNames,parseBodyCSV,mergeBodyRows,bodyHistory,saveBodyMeasurement} from './body.js';
import {workoutSession,workoutSessionSummary,workoutSessionHeading,previousExercise} from './workout.js';
import {workoutItems,serializeWorkoutItems,updateStrengthSet,addStrengthSet,removeStrengthSet,appendWorkoutLine,applyPlanGoals,snapshotWorkoutPlan,formatExerciseItem,nextIncompleteSetIndex as findNextIncompleteSet,strengthItemComplete,shouldContinueRestAfterSet,lastCompletedStrengthIndex} from './workout-sets.js';
import {activityIntervals,activityTimeLabel,recordKindLabel,activityEndForEdit,captureActivityEnd,ongoingActivities,dayActivityStats,isLongRunning,longRunNeedsConfirm,longRunAckFields} from './domain.js';
import {shouldConfirmOngoingStart,resolveOngoingEndChoices,applyOngoingEnds,captureTimingFields} from './activity-start-confirm.js';
import {readPrimaryActivityId,resolvePrimaryActivity,readDeviceId,setPrimaryPreference,mirrorPrimaryPreference,primaryIdFromState} from './activity-primary.js';
import {syncLiveActivityCommand,listenForLiveActivityRefresh} from './live-activity.js';
import {createWatchSnapshotGate,refreshWatchAfterSync} from './watch-snapshot.js';
import {captureModeForShortcut,captureSubmitLabel} from './capture-shortcuts.js';
import {buildDayAgenda,visibleDayRecords as dayVisibleRecords} from './agenda.js';
import {createToast} from './toast.js';
import {cloudConfig} from './cloud-config.js';
import {monthBefore,shiftDate,weekStart,templateEntry,saveWeeklyReview} from './insights.js';
import {featureUI} from './feature-ui.js';
import {readUiDesign,dayProgressPanelHtml} from './ui-design.js';
import {MAX_PHOTOS,makePhotoStore,preparePhoto,photoStage,collectPhotoRefs,decodePhotoBundle} from './photos.js';
import {weekdays,todayKey,uid,emptyState,migrate,isDate,isTime,routinesForDate,versionAt,setRoutineVersion,archiveRoutine,routineAction,eventAction,syncLog,workoutSummary,inferKind,recordsForDate,recordedDates,lifeLabels,validateBackup,mergeBackup,dayDocument,allDocument,taskMatches,taskComplete,setTaskFlag,sortTasks} from './domain.js';
import {parseTaskBulkText,planTaskBulkImport,applyTaskBulkImport,formatTaskBulkPreview} from './task-bulk-paste.js';
const $=s=>document.querySelector(s),esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const params=new URLSearchParams(location.search),sandbox=params.has('sandbox'),qaDevice=sandbox&&/^[a-z0-9-]{1,30}$/.test(params.get('device')||'')?params.get('device'):'';
const guestKey=sandbox?'hazeflow-qa-v2'+(qaDevice?'-device-'+qaDevice:''):'hazeflow-v1';let key=guestKey;
let pendingCaptureStart=null;
let taskBulkPreviewText='';

const iconPaths={goals:'<path d="M5 21V3m0 1h14l-3 5 3 5H5"/>',assets:'<path d="M3 20h18M5 20v-7h4v7m2 0V8h4v12m2 0V4h4v16"/>',money:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 9h18m-6 5h3"/>',day:'<circle cx="12" cy="12" r="8"/><path d="M12 7v5l3 2"/>',week:'<rect x="4" y="5" width="16" height="15" rx="2"/><path d="M8 3v4m8-4v4M4 10h16"/>',tasks:'<circle cx="12" cy="12" r="8"/><path d="m8 12 3 3 5-6"/>',routines:'<path d="M4 8h12l-3-3m7 11H8l3 3M4 8v5m16 3v-5"/>',history:'<path d="M6 4h12v16H6zM9 8h6m-6 4h6m-6 4h4"/>',diary:'<path d="M5 4h14v16H5zM9 4v16m3-11h4m-4 4h4"/>',compare:'<path d="M4 8h16l-4-4M20 16H4l4 4"/>',review:'<path d="M5 20V10m7 10V4m7 16v-7M3 20h18"/>',favorites:'<path d="m12 3 3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1Z"/>',life:'<path d="M20 7c-2-4-6-3-8 0-2-3-6-4-8 0-2 4 2 7 8 12 6-5 10-8 8-12Z"/>',moon:'<path d="M20 14a8 8 0 0 1-10-10 8 8 0 1 0 10 10Z"/>',sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1 1m12 12 1 1M5 19l1-1M18 6l1-1"/>'};
const icon=name=>`<svg class="ui-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${iconPaths[name]||''}</svg>`;
const lastGroupViews={};
$('.dashboard-launch').innerHTML=icon('week')+'<span>대시보드</span>';
document.querySelectorAll('nav [data-group]').forEach(b=>{const g=menuGroups.find(g=>g.id===b.dataset.group);b.innerHTML=icon(g.icon)+`<span>${g.label}</span>`});
function renderNavigation(){const group=groupForView(view);lastGroupViews[group.id]=view;document.querySelectorAll('[data-group]').forEach(b=>{const active=b.dataset.group===group.id;b.classList.toggle('active',active);if(active)b.setAttribute('aria-current','true');else b.removeAttribute('aria-current')});const nav=$('#section-nav');nav.hidden=group.views.length===1;nav.setAttribute('aria-label',group.label+' 하위 메뉴');nav.innerHTML=group.views.map(([id,label])=>`<button type="button" data-view="${id}" class="${id===view?'active':''}" ${id===view?'aria-current="page"':''}>${label}</button>`).join('')}
let theme='light';try{theme=recordStorage.getItem(key+'-theme')==='dark'?'dark':'light'}catch{}
let uiDesign='classic';try{uiDesign=readUiDesign(recordStorage.getItem(key+'-ui-design'))}catch{}
function applyTheme(){document.documentElement.dataset.theme=theme;const b=$('[data-act=theme]');if(b){b.innerHTML=icon(theme==='light'?'moon':'sun');b.setAttribute('aria-label',theme==='light'?'어두운 화면으로 전환':'밝은 화면으로 전환');b.title=theme==='light'?'어두운 화면':'밝은 화면'}document.querySelector('meta[name=theme-color]').content=theme==='dark'?'#141820':'#ffffff'}
function applyUiDesign(){document.documentElement.dataset.uiDesign=uiDesign}
applyTheme();
applyUiDesign();
let photoStore=makePhotoStore(key+'-photos');let editorPhotos=[],editorPhotoToken=0;const photoBusy=new Set(),photoFeedback=new Map();let photoPicker=null;
let recovery=null;
function load(){const raw=recordStorage.getItem(key);if(!raw)return emptyState();try{const state=validateBackup(JSON.parse(raw));mirrorPrimaryPreference(localStorage,key,state);return state}catch{recovery=raw;return emptyState()}}
function preferredPrimaryId(){return primaryIdFromState(data)||readPrimaryActivityId(localStorage,key)}
const watchGate=createWatchSnapshotGate({send(command){
 const node=document.getElementById('watch-snapshot-status');
 if(node)node.textContent='watch-snapshot:'+command.phase+':'+(command.recordId||'none');
 const pending=syncLiveActivityCommand(command);
 pending.then(result=>{
  const live=document.getElementById('live-activity-status');
  if(!live||!result)return;
  if(!['started','updated','ended','unchanged','unsupported','pending'].includes(result.status))return;
  const count=result.count==null||result.count===''?'':':'+result.count;
  live.textContent='live-activity:'+result.status+':'+(result.recordId||command.recordId||'none')+count;
 }).catch(()=>{});
 return pending;
}});
function publishLiveActivity(){return watchGate.publish(data,preferredPrimaryId())}
function deliverWatchRefresh(){return refreshWatchAfterSync({sync:async()=>{await account?.sync()},publish:()=>publishLiveActivity(),ready:()=>watchGate.isReady()})}
listenForLiveActivityRefresh(()=>{deliverWatchRefresh()});
const boardHashes=['#dashboard','#dashboard-all','#whiteboard','#whiteboard-all'];
let data=load(),date=isDate(params.get('notification-date'))?params.get('notification-date'):todayKey(),view=['day','tasks','study'].includes(params.get('notification-view'))?params.get('notification-view'):boardHashes.includes(location.hash)?'tasks':'day',filter='전체',query='',historyRecordLimit=100,historyDateLimit=60,diarySearchLimit=30,undoState=null,aiReady=false,taskScope='all',taskListFilter='전체',captureKind='일상',purchaseChartFamily='',favoriteQuery='',studyHistory={subjectId:'',query:'',limit:60};
let tossPortfolio=null,tossBusy=false,tossError='',tossCheckedKey='',tossCacheAt=0,tossEligible=false,tossHistory=[];
let quoteRows=[],quoteError='',quoteBusy=false,quoteLast=0;
let whiteboardMode=boardHashes.includes(location.hash),whiteboardScope=location.hash.endsWith('-all')?'all':'today',whiteboardDate=todayKey();
if(whiteboardMode&&!history.state?.hazeBoard){const hash=location.hash;history.replaceState({hazeReminder:true},'',location.pathname+location.search);history.pushState({hazeBoard:true},'',location.pathname+location.search+hash)}
let compareLeft='',activityListOpen=false,bodyPreviewText='',moneyPreviewText='';
function readDrafts(){try{return restoreCaptureDrafts(sessionStorage.getItem(key+'-capture-drafts'))}catch{return {}}}
let draftWarning=false,draftTimer;function persistDrafts(){clearTimeout(draftTimer);try{const value=serializeCaptureDrafts(drafts),name=key+'-capture-drafts';if(sessionStorage.getItem(name)!==value)sessionStorage.setItem(name,value)}catch{if(!draftWarning){draftWarning=true;notify('초안을 이 탭에 보관하지 못했어요. 작성한 내용을 기록으로 저장해주세요.')}}}
function scheduleDrafts(){clearTimeout(draftTimer);draftTimer=setTimeout(persistDrafts,300)}
const drafts=readDrafts(),timeNow=()=>new Date().toTimeString().slice(0,5),future=()=>date>todayKey(),executionTime=()=>date===todayKey()?timeNow():'';
const stateName=s=>({done:'완료',doing:'진행 중',skipped:'건너뜀',pending:'예정',planned:'예정'})[s]||'예정';
const btn=(text,act,id='',cls='',attrs='')=>`<button type="button" class="${cls}" data-act="${act}" ${act==='ai-draft'&&!aiReady?'disabled title="AI 연결 설정이 필요해요."':''} ${id?`data-id="${esc(id)}"`:''} ${attrs}>${text}</button>`;
const field=(name,title,value='',type='text',extra='')=>`<label>${title}<input name="${name}" type="${type}" value="${esc(value)}" ${extra}></label>`;
const card=(title,body,action='')=>`<section class="card"><div class="card-head"><h2>${title}</h2>${action}</div><div class="card-body">${body}</div></section>`;
const empty=text=>`<p class="empty">${text}</p>`;
const taxPaymentFlow=createTaxPaymentFlow({getData:()=>data,getOwner:()=>key,commit,openEditor,esc,field,btn,notify,download,today:todayKey,uid});
const taxFlow=createTaxFlow({getData:()=>data,getOwner:()=>key,commit,openEditor,esc,field,btn,notify,download,today:todayKey,uid,render});
const incomeFlow=createIncomeFlow({getData:()=>data,getOwner:()=>key,commit,openEditor,esc,field,btn,notify,download,today:todayKey,uid});
const studyFlow=createStudyFlow({getData:()=>data,commit,openEditor,notify,download,esc,field,btn,sync:()=>account?.sync(),onStarted:async startDate=>{date=startDate;view='study';await render()}});
const features=featureUI({esc,btn,card,empty,field,photoGallery,originalAttribute});
let account=null,accountLoading=false,needsPaint=false;
const healthFlow=createHealthFlow({getData:()=>data,getOwner:()=>key,commit,openEditor,esc,notify,sync:()=>account?.sync()});
const toast=createToast({show(text,undo){$('#notice span').textContent=text;$('#notice [data-act=undo]').hidden=!undo;$('#notice').hidden=false},hide(){$('#notice').hidden=true}});
function notify(text,undo=false){toast.present(userMessage(text),undo)}
const restHooks={};
const restTimer=installRestTimer({
 notify,
 hasNextIncompleteSet:anchor=>restHooks.hasNextIncompleteSet?.(anchor),
 onCompleteNextSet:anchor=>restHooks.onCompleteNextSet?.(anchor),
 onRestCompleted:payload=>queueMicrotask(()=>persistMeasuredRest(payload)),
});
async function persistMeasuredRest({anchor,seconds,endedAt}={}){
 const current=anchor;
 if(!current||!Number.isFinite(seconds)||seconds<1)return;
 const entry={itemIndex:current.itemIndex,seconds,endedAt};
 try{
  if(current.source==='log'&&current.logId){
   await commit(d=>{
    const log=d.logs.find(l=>l.id===current.logId&&l.kind==='운동'&&!l.sourceId);
    if(!log)return;
    log.workoutRests=appendWorkoutRest(log.workoutRests,entry);
   },{paint:false});
   return;
  }
  const draft=drafts[date]||{};
  drafts[date]={...draft,workoutRests:appendWorkoutRest(draft.workoutRests,entry)};
  scheduleDrafts();
 }catch(error){notify(error.message||'휴식 시간을 저장하지 못했어요.')}
}
function workoutRestsSummary(l){
 const avg=averageRestSeconds(l?.workoutRests);
 if(avg==null)return '';
 const count=l.workoutRests.length;
 return `<small class="workout-rests-summary">세트 사이 휴식 ${count}회 · 평균 ${esc(formatRestClock(avg))}</small>`;
}
function reminderSettings(){return readReminderSettings(recordStorage.getItem(key+'-notification-settings'))}
const nativeReminders=createNativeLocalReminders({getSettings:reminderSettings,getData:()=>data,navigate(nextView,nextDate){if(isDate(nextDate)&&['day','tasks','study'].includes(nextView)){date=nextDate;view=nextView;render()}}});
function publishLocalReminders(){const node=document.getElementById('local-reminder-status');if(node)node.textContent='local-reminder:checking:0';nativeReminders.sync().then(result=>{if(!node||!result)return;if(!['scheduled','cleared','denied','prompt','unsupported','skipped'].includes(result.status))return;node.textContent='local-reminder:'+result.status+':'+(result.count??0)+(result.reason?':'+result.reason:'')}).catch(()=>{})}
const reminders=createReminders({storage:recordStorage,getOwner:()=>key,getData:()=>data,openEditor,esc,notify,baseURL:import.meta.env.BASE_URL,nativeLocal:nativeReminders,navigate(nextView,nextDate){if(isDate(nextDate)){date=nextDate;view=nextView;render()}}});
let exercisePickerRows=[];
let exercisePickerTarget={source:'capture',logId:''};
let workoutAppendBusy=false;
const liveWorkoutDone={};
function persistLiveWorkoutDone(){try{sessionStorage.setItem(key+'-workout-set-done',JSON.stringify(liveWorkoutDone))}catch{}}
function replaceLiveWorkoutDone(next){for(const mark of Object.keys(liveWorkoutDone))delete liveWorkoutDone[mark];Object.assign(liveWorkoutDone,next);persistLiveWorkoutDone()}
function dropSetDoneForLogs(ids){const drop=new Set(ids||[]);if(!drop.size)return;let dirty=false;for(const mark of Object.keys(liveWorkoutDone)){if(drop.has(mark.split(':').slice(0,-2).join(':'))){delete liveWorkoutDone[mark];dirty=true}}if(dirty)persistLiveWorkoutDone()}
function loadLiveWorkoutDone(){for(const mark of Object.keys(liveWorkoutDone))delete liveWorkoutDone[mark];try{Object.assign(liveWorkoutDone,readSetDoneMap(JSON.parse(sessionStorage.getItem(key+'-workout-set-done')||'{}')))}catch{}}
function pruneLiveWorkoutDone(){const next=pruneSetDoneMap(liveWorkoutDone,ongoingActivityLogs().map(l=>l.id));const marks=Object.keys(liveWorkoutDone);if(marks.length===Object.keys(next).length&&marks.every(mark=>next[mark]))return;for(const mark of marks)delete liveWorkoutDone[mark];Object.assign(liveWorkoutDone,next);persistLiveWorkoutDone()}
loadLiveWorkoutDone();

async function commitCaptureStart({k,values,kind,text,photos,end,money,nutrition,workoutPlan,draftRests,endOngoingIds=[]}){
 const savedId=uid(),timing=captureTimingFields(values.mode);
 if(await commit(d=>{
  applyOngoingEnds(d.logs,endOngoingIds);
  const startedAt=values.mode==='activity'&&isTime(values.time)?new Date(k+'T'+values.time).toISOString():'';
  d.logs.push({id:savedId,date:k,time:values.time||'',kind,text,photos,memo:values.mode==='memo',...end,...timing,...(startedAt?{startedAt}:{}),...(money?{money}:{}),...(nutrition?{nutrition}:{}),...(workoutPlan?{workoutPlan}:{}),...(draftRests?.length?{workoutRests:mergeWorkoutRests([],draftRests)}:{})});
 },{paint:false})){
  settleCaptureRest(savedId,kind,text,values.mode,end);
  delete drafts[k];
  photoFeedback.delete(photoStatusKey({target:'capture',k}));
  pendingCaptureStart=null;
  await render();
  const ended=endOngoingIds.length;
  notify(end.endTime?'끝난 활동을 기록했어요.':ended?('선택한 활동을 종료하고 새 기록을 남겼어요.'):'기록을 남겼어요.');
  account?.sync();
  return true;
 }
 return false;
}
async function openCaptureOngoingConfirm(pending){
 pendingCaptureStart=pending;
 const rows=pending.ongoing.map(({log,interval})=>'<label class="ongoing-confirm-row"><span><b>'+esc(activityTitle(log,60,{ongoing:true}))+'</b><small>'+esc(recordKindLabel(log.kind))+' · '+esc(activityTimeLabel(log,interval))+'</small></span><span class="ongoing-confirm-choice"><input type="checkbox" name="endId" value="'+esc(log.id)+'"> 종료</span></label>').join('');
 await openEditor('진행 중인 활동','<form data-form="capture-ongoing-confirm"><p class="hint">새 활동을 시작하기 전에, 지금 진행 중인 활동을 끝낼지 골라 주세요. 체크하지 않으면 그대로 유지돼요.</p><div class="ongoing-confirm-list" role="group" aria-label="진행 중 활동 종료 선택">'+rows+'</div><p class="hint">선택하지 않은 활동은 자동으로 끝내지 않아요.</p><p class="error" id="form-error" role="alert"></p><button class="primary">선택대로 새 활동 시작</button></form>');
}

function ongoingActivityLogs(now=new Date()){
 const intervals=activityIntervals(data,now);
 return [...intervals.entries()].filter(([,v])=>v.ongoing).map(([id])=>data.logs.find(l=>l.id===id)).filter(Boolean)
  .sort((a,b)=>(a.date+a.time).localeCompare(b.date+b.time)||a.id.localeCompare(b.id));
}
function primaryOngoingActivity(now=new Date()){return resolvePrimaryActivity(ongoingActivityLogs(now),preferredPrimaryId())}
function ongoingWorkoutSession(now=new Date()){return ongoingActivityLogs(now).filter(l=>l.kind==='운동'&&!l.legacy&&!l.sourceId).at(-1)||null}
function activityTitle(l,max=48,{ongoing=false}={}){
 const heading=workoutSessionHeading(l?.kind,{ongoing});
 if(heading)return heading;
 const line=String(l?.text||'').split('\n')[0].trim()||recordKindLabel(l?.kind||'일상');
 return line.length>max?line.slice(0,max)+'…':line;
}
function activitySummaryLabel(l){
 if(l?.kind!=='운동')return '';
 return workoutSessionSummary(l.text);
}
async function exercisePicker(target={source:'capture',logId:''}){
 exercisePickerTarget={source:target.source==='log'?'log':'capture',logId:target.logId||''};
 if(exercisePickerTarget.source==='capture')rememberCapture();
 exercisePickerRows=workoutLibrary(data.logs,date);
 await openEditor('내 운동에서 골라 담기',`<form data-form="exercise-picker"><p class="hint">지난 기록의 세트별 중량·횟수를 그대로 담아요. 이미 적은 종목은 유지하고 새 종목만 추가해요.</p><div class="exercise-picker-list">${exercisePickerRows.map((row,i)=>`<label><input type="checkbox" name="exercise" value="${i}"><span><b>${esc(row.name)}</b><small>최근 ${row.date}${row.sets?' · '+row.sets+'세트':''}</small><code>${esc(row.text)}</code></span></label>`).join('')||'<p class="empty">종목을 남기면 이 목록에서 다시 골라 담을 수 있어요.</p>'}</div><p id="form-error" class="error" role="alert"></p>${exercisePickerRows.length?'<button class="primary">선택한 운동 담기</button>':''}</form>`);
}
function restAnchor(source,logId,itemIndex){return {source:source==='log'?'log':'capture',logId:logId||'',itemIndex:Number(itemIndex)}}
function restHostMarkup(source,logId,itemIndex){return `<div class="workout-rest-host" data-rest-host data-rest-source="${esc(source)}" data-rest-log="${esc(logId||'')}" data-rest-item="${Number(itemIndex)}"></div>`}
function workoutAppendControls(source,logId=''){
 return `<div class="workout-append-row" data-workout-append-source="${esc(source)}" data-workout-append-log="${esc(logId||'')}"><label>운동 한 줄 추가<input class="workout-append-line" maxlength="200" placeholder="예: 랫풀다운 20 10 3" aria-label="추가할 운동 한 줄"></label>${btn('추가','workout-append-line',logId||'','small-button')}</div>`;
}
function workoutPickerDetails(source,logId='',{extra=''}={}){
 return `<details class="workout-aux-details" data-workout-picker-target="${esc(source)}" data-workout-picker-log="${esc(logId||'')}"><summary>지난 운동에서 골라 담기</summary><p class="hint">필요할 때만 펼쳐 종목을 담아요.</p><div class="row-actions">${extra}${btn('내 운동에서 골라 담기','exercise-picker','','small-button')}</div></details>`;
}
function workoutHasStrength(text){return workoutSession(text).exercises.some(r=>r.type==='strength')}
async function appendWorkoutFromUi(button){
 if(workoutAppendBusy){notify('운동을 추가하고 있어요. 잠시만 기다려주세요.');return}
 const row=button?.closest?.('[data-workout-append-source]')||document.querySelector('[data-workout-append-source]');
 const input=row?.querySelector('.workout-append-line');
 const source=row?.dataset.workoutAppendSource==='log'?'log':'capture';
 const logId=row?.dataset.workoutAppendLog||button?.dataset?.id||'';
 const line=String(input?.value||'');
 workoutAppendBusy=true;
 if(button)button.disabled=true;
 try{
  const host=button?.closest?.('[data-original]')||document.querySelector(`[data-workout-log="${CSS.escape(logId||'')}"]`);
  const opened=source==='log'?renderedOriginal(host||button,structuredClone(data.logs.find(l=>l.id===logId)||null)):null;
  const base=source==='capture'?($('#capture-text')?.value||drafts[date]?.text||''):(opened?.text||data.logs.find(l=>l.id===logId)?.text||'');
  const next=appendWorkoutLine(base,line);
  await writeWorkoutText(source,logId,next,{openedText:base,openedRecord:opened,message:'운동을 추가했어요.'});
  restTimer.stop();
  if(input)input.value='';
  if(source==='log')await render();
  else {refreshWorkoutSetsHost();notify('운동을 추가했어요.');}
}catch(error){notify(error.message)}
 finally{workoutAppendBusy=false;if(button?.isConnected)button.disabled=false}
}
function continueRestAfterSetDone(source,logId,itemIndex){
 const items=workoutItems(workoutTextFor(source,logId));
 const doneMap=workoutDoneMap(source,logId);
 if(shouldContinueRestAfterSet(items,doneMap,itemIndex)){
  restTimer.startElapsed(Date.now(),restAnchor(source,logId,itemIndex));
  notify('세트 완료 · 자유 휴식을 표시해요.');
  return true;
 }
 restTimer.stop();
 notify('이 종목 세트를 모두 표시했어요. 자극 부위나 다음 운동을 이어서 남겨요.');
 return false;
}
function workoutDoneMap(source,logId=''){if(source==='log'&&logId){const prefix=logId+':';return Object.fromEntries(Object.entries(liveWorkoutDone).filter(([k])=>k.startsWith(prefix)).map(([k,v])=>[k.slice(prefix.length),v]));}return drafts[date]?.workoutSetDone||{}}
function setWorkoutDone(source,logId,itemIndex,setIndex,done){const mark=`${itemIndex}:${setIndex}`;if(source==='log'&&logId){const full=`${logId}:${mark}`;if(done)liveWorkoutDone[full]=true;else delete liveWorkoutDone[full];persistLiveWorkoutDone();return}const draft=drafts[date]||{};const map={...(draft.workoutSetDone||{})};if(done)map[mark]=true;else delete map[mark];drafts[date]={...draft,workoutSetDone:map};scheduleDrafts()}
function workoutTextFor(source,logId=''){
 if(source==='log'&&logId)return data.logs.find(l=>l.id===logId)?.text||'';
 return $('#capture-text')?.value??drafts[date]?.text??'';
}
function nextIncompleteSetIndex(source,logId,itemIndex){
 return findNextIncompleteSet(workoutItems(workoutTextFor(source,logId)),workoutDoneMap(source,logId),itemIndex);
}
async function completeNextSetFromRest(anchor){
 if(date!==todayKey()){restTimer.stop();notify('과거 기록에서는 휴식 타이머를 시작하지 않아요.');return}
 const source=anchor?.source==='log'?'log':'capture';
 const logId=anchor?.logId||'';
 const itemIndex=Number(anchor?.itemIndex);
 if(!Number.isInteger(itemIndex)||itemIndex<0){restTimer.stop();return}
 const setIndex=nextIncompleteSetIndex(source,logId,itemIndex);
 if(setIndex==null){restTimer.stop();notify('이 종목의 남은 세트가 없어요.');return}
 setWorkoutDone(source,logId,itemIndex,setIndex,true);
 continueRestAfterSetDone(source,logId,itemIndex);
 if(source==='capture')refreshWorkoutSetsHost();else await render();
}
restHooks.hasNextIncompleteSet=anchor=>nextIncompleteSetIndex(anchor.source,anchor.logId,anchor.itemIndex)!=null;
restHooks.onCompleteNextSet=anchor=>completeNextSetFromRest(anchor);
function workoutSetDoneControl(item,itemIndex,setIndex,{source='capture',logId='',done=false}={}){
 const attrs=`data-act="workout-set-done" data-item="${itemIndex}" data-set="${setIndex}" data-source="${esc(source)}" data-log="${esc(logId)}"`;
 if(done)return `<span class="workout-set-done-mark" role="status">완료</span><button type="button" class="workout-set-undo" ${attrs} aria-pressed="true" aria-label="${esc(item.name)} ${setIndex+1}세트 완료 취소">되돌리기</button>`;
 return `<button type="button" class="small-button" ${attrs} aria-pressed="false">세트 완료</button>`;
}
function workoutItemFinishedCue(item,itemIndex,{source='capture',logId='',showNext=false}={}){
 const feeling=source==='log'&&logId?btn('자극 부위 남기기','workout-feeling',logId,'small-button'):'';
 return `<div class="workout-item-finished" data-workout-finished="${itemIndex}"><p class="hint">${esc(item.name)} 세트를 모두 표시했어요.</p><div class="row-actions">${feeling}</div>${showNext?workoutAppendControls(source,logId):''}</div>`;
}
function workoutItemCard(item,itemIndex,{source='capture',logId='',live=false,doneMap={},finishedCueIndex=-1}={}){
 if(item.kind==='memo')return `<p class="hint">${esc(item.raw)}</p>`;
 if(item.kind==='cardio'||item.kind==='incline'){const prev=source==='log'&&logId?previousExercise(data.logs,data.logs.find(l=>l.id===logId)||{date,text:''},{name:item.name,key:item.key,type:item.kind==='incline'?'incline':'cardio'}):null;return `<div class="workout-exercise workout-exercise-cardio"><strong>${esc(item.name)}</strong><span>${esc(formatExerciseItem(item))}</span>${prev?`<small>이전 ${prev.date} · ${esc(prev.label)}</small>`:''}${exerciseGuide(item.name,esc)}</div>`}
 const goal=item.planLabel||(Number.isFinite(item.goalKg)?`${item.goalKg}kg × ${item.goalReps} · 목표 ${item.goalSets}세트`:'');
 const muscles=exerciseMuscles(item.name);
 const resting=live&&restTimer.matches(source,logId,itemIndex);
 const finished=live&&strengthItemComplete(item,itemIndex,doneMap);
 return `<div class="workout-exercise${finished?' is-finished':''}" data-workout-item="${itemIndex}"><strong>${esc(item.name)}</strong>${goal?`<small class="workout-goal">목표 ${esc(goal)}</small>`:''}<small>사용 근육: ${muscles.length?esc(muscles.map(n=>muscleLabels[n]||n).join(' · ')):'미분류 · 추정하지 않아요'}</small><div class="workout-set-list">${item.sets.map((set,si)=>{const key=`${itemIndex}:${si}`,done=!!doneMap[key];return `<div class="workout-set-row ${done?'is-done':''}"><span>${si+1}</span><label><input type="number" inputmode="decimal" step="any" min="0" value="${set.kg}" data-workout-field="kg" data-item="${itemIndex}" data-set="${si}" data-source="${esc(source)}" data-log="${esc(logId)}" aria-label="${esc(item.name)} ${si+1}세트 중량"><span>kg</span></label><label><input type="number" inputmode="numeric" step="1" min="1" value="${set.reps}" data-workout-field="reps" data-item="${itemIndex}" data-set="${si}" data-source="${esc(source)}" data-log="${esc(logId)}" aria-label="${esc(item.name)} ${si+1}세트 횟수"><span>회</span></label>${live?workoutSetDoneControl(item,itemIndex,si,{source,logId,done}):''}${item.sets.length>1?`<button type="button" class="small-button" data-act="workout-set-remove" data-item="${itemIndex}" data-set="${si}" data-source="${esc(source)}" data-log="${esc(logId)}" aria-label="${si+1}세트 삭제">×</button>`:''}</div>`}).join('')}</div>${resting?restHostMarkup(source,logId,itemIndex):''}${finished?workoutItemFinishedCue(item,itemIndex,{source,logId,showNext:itemIndex===finishedCueIndex}):''}<div class="row-actions"><button type="button" class="small-button" data-act="workout-set-add" data-item="${itemIndex}" data-source="${esc(source)}" data-log="${esc(logId)}">세트 추가</button>${exerciseGuide(item.name,esc)}</div></div>`;
}
function workoutSetsMarkup(text,{plan='',source='capture',logId='',live=false}={}){
 const items=applyPlanGoals(workoutItems(text),plan),doneMap=workoutDoneMap(source,logId);
 if(!items.length)return '<p class="hint">한 줄 문법으로 적으면 종목·세트가 여기 나타나요.</p>';
 const finishedCueIndex=live?lastCompletedStrengthIndex(items,doneMap):-1;
 return `${items.map((item,i)=>workoutItemCard(item,i,{source,logId,live,doneMap,finishedCueIndex})).join('')}`;
}
function workoutHasFinishedCue(source,logId,text,plan=''){
 if(date!==todayKey())return false;
 return lastCompletedStrengthIndex(applyPlanGoals(workoutItems(text),plan||''),workoutDoneMap(source,logId))>=0;
}
function workoutAppendOutside(source,logId='',text='',plan=''){
 return workoutHasFinishedCue(source,logId,text,plan)?'':workoutAppendControls(source,logId);
}
async function openVideoFavorite(id){
 const item=data.favorites.find(t=>t.id===id&&t.kind==='영상');
 if(!item){notify('영상을 찾을 수 없어요.');return}
 const url=normalizeVideoUrl(item.text);
 if(!url){notify('YouTube 링크를 확인해주세요.');return}
 await commit(d=>{d.favorites=markVideoOpened(d.favorites,id)},{paint:false});
 window.open(url,'_blank','noopener,noreferrer');
}
function workoutVideoShelf(){
 const total=videoFavoriteCount(data.favorites);
 const videos=recentVideoFavorites(data.favorites,3);
 return `<details class="workout-video-fold"><summary>영상 즐겨찾기 <small>필요할 때만${total?` · 전체 ${total}`:''}</small></summary><div class="workout-video-fold-body"><p class="hint">최근 ${Math.min(3,videos.length||0)}개만 보여요. 기구만 하는 날은 접어 두세요.</p>${videos.map(t=>`<article class="workout-video-row"><div><strong>${esc(t.title)}</strong>${t.note?`<small>${esc(t.note)}</small>`:''}<small class="workout-video-url">${esc(t.text)}</small></div>${btn('열기','open-video-favorite',t.id,'small-button primary')}</article>`).join('')||'<p class="empty">저장한 유튜브 링크가 없어요.</p>'}<div class="row-actions">${btn('＋ 영상 링크 저장','new-video-favorite','','small-button')}${btn('전체 보기','view-favorites','','small-button')}</div></div></details>`;
}
function workoutSessionFollowup(l,{live=false}={}){
 return `${workoutAppendOutside('log',l.id,l.text,l.workoutPlan||'')}${workoutPickerDetails('log',l.id)}${workoutVideoShelf()}${workoutEnergy(l)}${workoutFeeling(l)}`;
}
function refreshWorkoutSetsHost(){
 const host=$('#workout-sets-host');if(!host)return;
 const text=$('#capture-text')?.value??drafts[date]?.text??'';
 const plan=drafts[date]?.workoutPlan||'';
 host.innerHTML=workoutSetsMarkup(text,{plan,source:'capture',live:date===todayKey()});
 restTimer.attach();
}
async function writeWorkoutText(source,logId,nextText,{openedText='',openedRecord=null,message='세트를 수정했어요.'}={}){
 if(source==='capture'){
  const ta=$('#capture-text');if(ta)ta.value=nextText;
  const old=drafts[date]||{};
  drafts[date]={...old,text:nextText,kind:'운동',manualKind:true,workoutPlan:old.workoutPlan||''};
  applyCaptureKind('운동',{manual:true,persist:false});rememberCapture();refreshWorkoutSetsHost();updateCapturePreview();return;
 }
 const opened=openedRecord||structuredClone(data.logs.find(l=>l.id===logId));
 if(!opened||opened.kind!=='운동'||opened.sourceId)throw Error('수정할 운동 기록을 찾지 못했어요.');
 await commit(d=>{
  const l=d.logs.find(l=>l.id===logId);
  assertRecordUnchanged(l,opened);
  if(l.kind!=='운동'||l.sourceId)throw Error('운동 기록이 바뀌었어요.');
  l.workoutPlan=snapshotWorkoutPlan(l.workoutPlan,openedText||opened.text);
  l.text=nextText;
 },{undo:true,message});
}
async function mutateWorkoutSets(source,logId,mutator,control=null){
 const host=control?.closest?.('[data-original]')||(logId?document.querySelector(`[data-workout-log="${CSS.escape(logId)}"]`):null);
 const opened=source==='log'?renderedOriginal(host||control,structuredClone(data.logs.find(l=>l.id===logId)||null)):null;
 const text=source==='capture'?($('#capture-text')?.value??drafts[date]?.text??''):(opened?.text||data.logs.find(l=>l.id===logId)?.text||'');
 const next=serializeWorkoutItems(mutator(workoutItems(text)));
 await writeWorkoutText(source,logId,next,{openedText:text,openedRecord:opened});
 if(source==='log')await render();
}
$('#notice').addEventListener('pointerenter',()=>toast.setPaused('pointer',true));
$('#notice').addEventListener('pointerleave',()=>toast.setPaused('pointer',false));
$('#notice').addEventListener('focusin',()=>toast.setPaused('focus',true));
$('#notice').addEventListener('focusout',()=>setTimeout(()=>toast.setPaused('focus',$('#notice').contains(document.activeElement)),0));
function openedFor(button,collection){const row=data[collection]?.find(item=>item.id===button.dataset.id);return renderedOriginal(button,row?structuredClone(row):null)}
async function commit(fn,{paint=true,undo=false,message=''}={}){
 if(accountLoading){notify('로그인과 기록을 확인하고 있어요. 잠시 후 다시 저장해주세요.');return false}
 if(recovery){notify('저장된 기록을 읽지 못해요. 원본을 내보낸 뒤 복원해주세요.');return false}
 const owner=key;let before,serialized;
 try{await recordStorage.update(owner,raw=>{const latest=raw?validateBackup(JSON.parse(raw)):emptyState();before=structuredClone(latest);fn(latest);validateBackup(latest);serialized=JSON.stringify(latest);return serialized});if(owner!==key)return true;data=validateBackup(JSON.parse(serialized));account?.changed();if(undo)undoState={before,after:serialized};if(paint)await render();if(message)notify(message,undo);publishLiveActivity();publishLocalReminders();return true}catch(e){const message=e.message||'저장하지 못했어요. 기록은 그대로 유지했어요.',inline=document.querySelector('dialog[open] #form-error');if(inline)inline.textContent=message;else notify(message);return false}
}
const fieldAutosaves=new WeakMap();
async function render(){
 persistDrafts();
 if(photoPicker?.isOpen()||photoBusy.size){needsPaint=true;return}
 if(view==='compare'){if(date>todayKey())date=todayKey();if(compareLeft&&compareLeft>date)compareLeft=monthBefore(date)}
 document.body.dataset.view=view;document.body.classList.toggle('whiteboard-mode',view==='tasks'&&whiteboardMode);const boardHash=view==='tasks'&&whiteboardMode?(whiteboardScope==='all'?'#dashboard-all':'#dashboard'):'';if(location.hash!==boardHash&&(['',...boardHashes].includes(location.hash)))history.replaceState(null,'',location.pathname+location.search+boardHash);
 const meta={income:['소득·세금','연간 소득·소비·세금 자료를 따로 비교해요.'],study:['공부 흐름','시작하고, 남기고, 다시 꺼내보고, 설명해봐요.'],goals:['목표·버킷리스트','올해 이루고 싶은 것과 언젠가 해보고 싶은 것을 모아요.'],assets:['자산관리','잔액을 기록하고 자산과 부채의 변화를 살펴봐요.'],money:['가계부','짧게 입력하고, 이번 달의 돈 흐름을 살펴봐요.'],day:['나의 하루','반복할 생활과 오늘의 계획을 보고, 실제 하루를 남겨요.'],week:['캘린더','한 달의 일정과 할 일을 함께 확인해요.'],routines:['루틴 설정','한 번 설정하고, 정한 요일마다 실행만 체크해요.'],history:['활동 기록','날짜를 따라 식사·운동·생활의 변화를 돌아봐요.'],diary:['일기','기억하고 싶은 순간과 마음을 남겨요.'],tasks:['할 일','기한 없이 모아두거나 날짜·시간을 지정해 관리해요.'],life:['생활 상태','필요한 항목만 기록해도 괜찮아요.'],compare:['과거 비교','사진과 기록을 나란히 놓고, 나의 변화를 살펴봐요.'],review:['주간 회고','계획과 실제 하루를 돌아보고 다음 주를 준비해요.'],favorites:['식사·운동·영상 즐겨찾기','자주 쓰는 내용과 홈트 링크를 저장하고 필요할 때 불러오거나 열어요.']};
 $('h1').textContent=meta[view][0];$('#subtitle').textContent=meta[view][1];$('#sandbox-banner').hidden=!sandbox;$('#sandbox-banner').textContent='점검 전용 공간 · 실제 기록과 분리되어 있어요.'+(qaDevice?' · 기기 '+qaDevice:'');
 $('#date-title').textContent=new Date(date+'T12:00:00').toLocaleDateString('ko-KR',{year:'numeric',month:'long',day:'numeric',weekday:'short'});$('#selected-date').value=date;
 renderNavigation();
 $('#day-summary').textContent=`일정 ${data.events.filter(e=>e.date===date).length} · 루틴 ${routinesForDate(data,date).length} · 기록 ${recordsForDate(data,date).length}`;
 $('#content').innerHTML=({income:()=>incomeView(data,{esc,btn,card,today:todayKey()}),study:()=>studyView(data,date,todayKey(),activityIntervals(data),{esc,btn,card,empty},studyHistory),goals:goalsView,assets:assetsView,money:moneyView,day:dayView,week:weekView,routines:routinesView,history:historyView,diary:diaryView,life:lifeView,tasks:tasksView,compare:()=>features.compare(data,date,compareLeft),review:()=>features.review(data,date),favorites:()=>features.library(data,date,favoriteQuery)})[view]();
 document.body.classList.toggle('has-ongoing-bar',view==='day'&&date===todayKey()&&!!primaryOngoingActivity());
 for(const [selector,collection] of [['#diary-form','diary'],['#life-form','life']]){const form=$(selector);if(form)prepareFieldAutosave(form,collection);}
 if(view==='day'&&date<=todayKey())restoreCapture();if(view==='assets'){if(account?.userId()&&!tossBusy&&Date.now()-tossCacheAt>300000)queueMicrotask(refreshToss);paintQuotes();if(Date.now()-quoteLast>30000)await refreshQuotes()}await hydratePhotos();
 const hasSaved=data.studySubjects.length||recordedDates(data).length||data.favorites.length||Object.keys(data.weeklyReviews).length||data.routineTemplates.length||data.tasks.length;
 const migration=$('#migration-note');migration.hidden=import.meta.env.DEV||sandbox||!!hasSaved||!!account?.userId();
 if(recovery)notify('저장된 데이터를 읽지 못했어요. 내보내기에서 원본을 보관할 수 있어요.');
 pruneLiveWorkoutDone();
 syncRestWithSession();
}
function captureDraftHostsRest(anchor){
 if(!anchor||anchor.source==='log')return true;
 if(date!==todayKey()||view!=='day')return false;
 return workoutItems(drafts[date]?.text||'')[anchor.itemIndex]?.kind==='strength';
}
function syncRestWithSession(){
 if(restTimer.mode==='idle')return;
 const anchor=restTimer.anchor;
 if(!shouldKeepRestTimer(anchor,activityIntervals(data),captureDraftHostsRest(anchor))){restTimer.stop();return}
 restTimer.attach();
}
function settleCaptureRest(logId,kind,text,mode,end){
 const anchor=restTimer.anchor;
 const decision=captureRestAfterSave({anchor,kind,mode,ended:!!(end?.endDate&&end?.endTime),itemKind:workoutItems(text)[anchor?.itemIndex]?.kind});
 if(decision==='stop')restTimer.stop();
 else if(decision==='retarget')restTimer.retarget({source:'log',logId,itemIndex:anchor.itemIndex});
}
function stepList(r,disabled=false){return `<div class="steps">${r.steps.map(s=>{const done=!!r.run?.checked.includes(s.id);return `<label class="step"><input type="checkbox" data-step="${esc(s.id)}" data-routine="${esc(r.id)}" ${shownCheckedAttribute(done)} ${done?'checked':''} ${disabled?'disabled':''}><span>${esc(s.title)}</span>${s.minutes?`<small>${s.minutes}분</small>`:''}</label>`}).join('')}</div>`}
function routineCard(r){const status=r.run?.status||'pending',shown=shownStatusAttribute(status);return `<article class="routine-run ${status}" id="routine-run-${esc(r.id)}" tabindex="-1"><div class="row"><div><small>${r.time||'시간 미정'} · 반복 루틴</small><h3>${esc(r.title)}</h3></div><span class="badge">${stateName(status)}</span></div>${stepList(r,future()||status==='skipped')}<div class="routine-progress"><progress aria-label="${esc(r.title)} 단계 완료" value="${r.run?.checked.length||0}" max="${r.steps.length}"></progress><small>${r.run?.checked.length||0} / ${r.steps.length} 단계 완료</small></div>${r.run?.startedAt||r.run?.endedAt?`<p class="hint">실제 ${r.run.startedAt?'시작 '+r.run.startedAt:''} ${r.run.endedAt?'완료 '+r.run.endedAt:''}</p>`:''}<div class="row-actions">${future()?'<span class="hint">미래의 실행 체크는 해당 날짜에 할 수 있어요.</span>':`${status==='pending'?btn('지금 시작','routine-start',r.id,'',shown):''}${status==='doing'||status==='pending'?btn('모두 완료','routine-done',r.id,'',shown):''}${status==='pending'||status==='doing'?btn('오늘 건너뛰기','routine-skip',r.id,'',shown):btn('실행 초기화','routine-reset',r.id,'',shown)}`}</div></article>`}
function eventCard(e,timeline=false){const status=e.status||'planned',shown=shownStatusAttribute(status);return `<article class="plan-row ${status}"><div><small>${timeline?'계획 · 일정':e.start+'–'+e.end} · ${stateName(status)}</small><button class="text-button" data-act="edit-event" data-id="${e.id}">${esc(e.title)}</button>${e.actualStart||e.actualEnd?`<p class="hint">실제 ${e.actualStart?'시작 '+e.actualStart:''} ${e.actualEnd?'완료 '+e.actualEnd:''}</p>`:''}</div><div class="row-actions">${future()?'':status==='planned'?btn('지금 시작','event-doing',e.id,'',shown):status==='doing'?btn('완료','event-done',e.id,'',shown)+btn('초기화','event-planned',e.id,'',shown):btn('되돌리기','event-planned',e.id,'',shown)}${!future()&&status==='planned'?btn('건너뛰기','event-skipped',e.id,'',shown):''}</div></article>`}
function taskRow(t,sticky=false){const overdue=!t.done&&t.dueDate&&t.dueDate<todayKey();return `<article class="reminder-row ${sticky===true?'sticky-task':''} ${t.flagged?'is-important':''} ${t.done?'sticky-done':''}">${sticky&&t.flagged?'<span class="sticky-important">★ 중요</span>':''}<label class="reminder-check"><input type="checkbox" data-task="${t.id}" aria-label="${esc(t.title)} 완료" ${t.done?'checked':''}><span class="${t.done?'strike':''}">${esc(t.title)}</span></label><div class="reminder-detail">${t.note?(t.note.length>160||t.note.includes('\n')?`<details class="task-note"><summary>세부 내용 보기</summary><p>${esc(t.note)}</p></details>`:`<p>${esc(t.note)}</p>`):''}<small class="${overdue?'overdue':''}">${t.dueDate?`${t.dueDate}${t.dueTime?' '+t.dueTime:''}${overdue?' · 기한 지남':''}`:'기한 없음'} · ${esc(t.listName)}</small></div><div class="reminder-actions"><button type="button" class="small-button" data-act="flag-task" data-id="${esc(t.id)}" aria-pressed="${!!t.flagged}" aria-label="${t.flagged?'중요 표시 해제':'중요 표시'}">${t.flagged?'★ 중요':'☆ 중요'}</button>${btn('수정','edit-task',t.id,'small-button')}<button type="button" class="small-button" data-act="delete-task" data-id="${esc(t.id)}" ${originalAttribute(esc,t)} aria-label="${esc(t.title)} 삭제">×</button></div></article>`}
function taskList(){const tasks=sortTasks(data.tasks.filter(t=>t.dueDate===date||(!t.done&&date===todayKey()&&t.dueDate&&t.dueDate<date))),undated=data.tasks.filter(t=>taskMatches(t,'noDate')).length;return `${tasks.map(t=>taskRow(t,false)).join('')||empty('이 날짜에 기한이 있는 할 일이 없어요.')}<div class="row-actions">${btn('＋ 할 일 추가','new-task-day')}${btn('전체 보기'+(undated?' · 기한 없음 '+undated:''),'view-tasks')}</div>`}
function whiteboardView(){const today=todayKey(),items=whiteboardTasks(data.tasks,today,whiteboardScope),events=data.events.filter(e=>e.date===date).sort((a,b)=>a.start.localeCompare(b.start));return `<section class="whiteboard dashboard-mode"><div class="whiteboard-toolbar"><div><small>${today}${sandbox?' · 점검 전용':''}</small><h1>대시보드</h1><p>해야 할 일과 일정을 한눈에</p></div><div class="row-actions">${btn('할 일 목록으로','whiteboard-close')}<button type="button" data-act="whiteboard-close" aria-label="대시보드 닫기">✕</button></div></div><div class="dashboard-board-grid"><section class="dashboard-task-panel" aria-labelledby="dashboard-task-title"><div class="dashboard-panel-title"><h2 id="dashboard-task-title">할 일 <span>${items.length}</span></h2>${btn('＋ 할 일 추가','new-task','','primary')}</div><div class="row-actions dashboard-scope"><button type="button" data-act="whiteboard-scope" data-id="today" aria-pressed="${whiteboardScope==='today'}" class="${whiteboardScope==='today'?'selected':''}">오늘 할 일</button><button type="button" data-act="whiteboard-scope" data-id="all" aria-pressed="${whiteboardScope==='all'}" class="${whiteboardScope==='all'?'selected':''}">전체 할 일</button></div><p class="hint">${whiteboardScope==='today'?'오늘·기한 지남·기한 없는 할 일':'모든 미완료 할 일'} · 완료하면 포스트잇이 사라져요.</p><div class="sticky-board whiteboard-notes">${items.map(t=>taskRow(t,true)).join('')||`<div class="whiteboard-empty">남은 할 일이 없어요.</div>`}</div></section><section class="dashboard-calendar-panel" aria-labelledby="dashboard-calendar-title"><div class="dashboard-panel-title"><h2 id="dashboard-calendar-title">일정 캘린더</h2>${btn('오늘로','dashboard-today','','small-button')}</div>${weekView(true)}<div class="dashboard-selected-day"><div class="dashboard-panel-title"><h3>${date} 일정 <span>${events.length}</span></h3>${btn('＋ 일정 추가','new-event','','small-button')}</div>${events.map(e=>eventCard(e)).join('')||empty('이 날짜에 등록된 일정이 없어요.')}</div></section></div><p class="whiteboard-footnote">이 주소를 북마크하면 대시보드로 바로 열려요. · Esc: 할 일 목록으로</p></section>`}
function tasksView(){if(whiteboardMode)return whiteboardView();const scopes=[['all','전체'],['today','오늘·기한 지남'],['scheduled','예정'],['noDate','기한 없음'],['flagged','중요'],['completed','완료됨']],state=reminderListState(data.tasks,{scope:taskScope,list:taskListFilter,today:todayKey()});taskListFilter=state.list;const {items,lists}=state;return `<div class="reminder-toolbar"><div class="reminder-scopes">${scopes.map(([id,title])=>`<button data-act="task-scope" data-id="${id}" class="${id===taskScope?'selected':''}">${title}<strong>${state.counts[id]}</strong></button>`).join('')}</div><div class="row"><label>목록<select id="task-list-filter"><option>전체</option>${lists.map(name=>`<option ${name===taskListFilter?'selected':''}>${esc(name)}</option>`).join('')}</select></label><div class="row-actions">${btn('여러 줄 붙여넣기','task-bulk-paste','','small-button')}${btn('＋ 할 일 추가','new-task','','primary')}</div></div></div>${card(scopes.find(x=>x[0]===taskScope)[1],items.map(t=>taskRow(t,false)).join('')||empty('할 일이 없어요.'))}<details class="capture-help"><summary>할 일 안내</summary><p class="hint">날짜는 기한 관리용이에요. 앱을 닫았을 때 푸시 알림은 보내지 않아요. 여러 줄은 <code>YYYY-MM-DD 제목</code> 형식으로 붙여 넣을 수 있어요. 로그인한 계정에만 저장돼요.</p></details>`}
async function taskBulkPasteEditor(){
 taskBulkPreviewText='';
 if(!account?.userId()){notify('로그인 후 여러 줄 할 일을 추가할 수 있어요. 기록은 내 계정에만 저장돼요.');return}
 await openEditor('할 일 여러 줄 붙여넣기',`<form data-form="task-bulk-paste"><p class="hint">한 줄에 <code>YYYY-MM-DD 할 일 내용</code> 형식으로 여러 줄을 붙여 넣어요. 등록 전에 미리 확인하고, 같은 날짜·제목은 건너뛰어요. 입력 내용은 분석·로그로 보내지 않아요.</p><label>붙여넣기<textarea name="lines" id="task-bulk-lines" rows="8" maxlength="20000" required placeholder="2026-01-02 가상 예시 할 일&#10;2026-01-03 다른 가상 예시"></textarea></label>${btn('가져올 내용 확인','task-bulk-preview')}<div id="task-bulk-preview"></div><p class="error" id="form-error" role="alert"></p><button class="primary">확인한 할 일 등록</button></form>`);
}
function taskBulkPastePreview(){
 const form=$('#editor [data-form=task-bulk-paste]');
 if(!form)return null;
 const text=String(new FormData(form).get('lines')||'');
 const parsed=parseTaskBulkText(text);
 const host=$('#task-bulk-preview'),err=$('#form-error');
 if(err)err.textContent='';
 if(!parsed.ok){
  taskBulkPreviewText='';
  if(host)host.innerHTML='';
  if(err)err.textContent=parsed.error;
  return null;
 }
 const plan=planTaskBulkImport(data.tasks,parsed.rows);
 taskBulkPreviewText=text;
 const preview=formatTaskBulkPreview(plan.accepted);
 if(host)host.innerHTML=`<p class="hint">등록 ${plan.accepted.length}건 · 건너뜀(중복) ${plan.duplicates.length}건${parsed.invalid.length?' · 형식 오류 '+parsed.invalid.length+'줄':''}${parsed.skipped?' · 빈 줄 '+parsed.skipped:''}</p><ul class="task-bulk-preview-list">${preview.map(r=>`<li><time>${esc(r.dueDate)}</time> ${esc(r.title)}</li>`).join('')||'<li class="hint">새로 넣을 항목이 없어요.</li>'}${plan.accepted.length>preview.length?`<li class="hint">… 외 ${plan.accepted.length-preview.length}건</li>`:''}</ul>`;
 return {parsed,plan};
}
const captureExamples={일상:'예: 점심 먹는 중, 커피 한 잔, 산책 20분',식사:'닭다리살 100g 단호박 100g',운동:'랫풀다운 15 15 3\n시티드로우 20 12 3\n마이마운틴 10 4 20',휴식:'커피 한 잔 마시며 쉬는 중',감정:'지금 느끼는 감정과 그 이유',업무:'지금 하는 업무나 마친 일',공부:'오늘 공부한 내용'};
function captureMode(mode){return `<fieldset class="capture-mode-switch"><legend>기록 방식</legend><label><input type="radio" name="mode" value="activity" ${mode!=='memo'?'checked':''}><span>▶ 활동 시작</span></label><label><input type="radio" name="mode" value="memo" ${mode==='memo'?'checked':''}><span>＋ 짧은 기록</span></label></fieldset>`}
function workoutBody(l,{compact=false}={}){
 if(l.kind==='식사'){const linked=expenseForMeal(data.logs,l),m=l.money||linked?.money;return `${l.text?`<p>${esc(l.text)}</p>`:''}${l.nutrition?`<p class="nutrition-summary">${esc(nutritionText(l.nutrition))}</p>`:''}${m?`<p class="meal-money-summary">${l.expenseId?'연결된 지출':'식사 지출'} · ${m.amount.toLocaleString('ko-KR')}원 · ${esc(m.merchant)} · 가계부에 한 번 집계</p>`:l.expenseId?'<p class="hint">연결된 지출을 찾을 수 없어요. 다시 연결하거나 연결을 해제해주세요.</p>':''}${!l.legacy&&!l.sourceId?`<div class="row-actions">${btn(l.expenseId?'지출 연결 변경':'기존 지출 연결','meal-expense-link',l.id,'small-button')}${linked?btn('영수증·거래 보기','edit-money',linked.id,'small-button'):''}</div>`:''}`;}

 const session=workoutSession(l.text);if(l.kind!=='운동')return `${l.text?`<p>${esc(l.text)}</p>`:''}${l.kind==='식사'&&l.nutrition?`<p class="nutrition-summary">${esc(nutritionText(l.nutrition))}</p>`:''}`;
 if(compact){const summary=workoutSessionSummary(l.text);return `<p class="hint agenda-session-hint">진행 중 세션 카드에서 종목·세트를 이어가요.${summary?` · ${esc(summary)}`:''}</p>`}
 if(!session.exercises.length)return `${l.text?`<p>${esc(l.text)}</p>`:''}${workoutHealthCard(l,{esc})}${workoutFeeling(l)}`;
 // Set-done/rest only while the activity is still ongoing — ended today logs keep editable kg/reps without restarting rest.
 const live=l.date===todayKey()&&!l.legacy&&!l.sourceId&&!!activityIntervals(data).get(l.id)?.ongoing;
 const summary=workoutSessionSummary(l.text);
 return `<div class="workout-session" data-workout-log="${esc(l.id)}" ${originalAttribute(esc,l)}>${workoutHealthCard(l,{esc})}<header><strong>${esc(workoutSessionHeading('운동'))}</strong>${summary?`<small>${esc(summary)}</small>`:''}</header>${workoutSetsMarkup(l.text,{plan:l.workoutPlan||'',source:'log',logId:l.id,live})}${workoutEnergy(l)}${workoutFeeling(l)}<details><summary>입력 원문</summary><p>${esc(l.text)}</p></details></div>`;
}
function liveWorkoutSessionCard(l){
 const interval=activityIntervals(data).get(l.id);
 const summary=activitySummaryLabel(l);
 const live=date===todayKey();
 return `<section class="card live-workout-session activity-ongoing" aria-labelledby="live-workout-heading" data-activity-id="${esc(l.id)}" data-workout-log="${esc(l.id)}" ${originalAttribute(esc,l)}><div class="card-body"><div class="live-workout-heading"><div><small>진행 중 운동 세션</small><h2 id="live-workout-heading">${esc(activityTitle(l,60,{ongoing:true}))}</h2><div class="activity-range">${esc(activityTimeLabel(l,interval))}${summary?` · ${esc(summary)}`:''}</div></div><span class="ongoing-badge"><i></i>진행 중</span></div><div class="workout-sets-host">${workoutSetsMarkup(l.text,{plan:l.workoutPlan||'',source:'log',logId:l.id,live})}</div>${workoutSessionFollowup(l,{live})}<details><summary>입력 원문</summary><p>${esc(l.text)}</p></details></div></section>`;
}
function durationLabel(minutes){const n=Math.max(0,minutes|0),h=Math.floor(n/60),m=n%60;if(h&&m)return h+'시간 '+m+'분';if(h)return h+'시간';return m+'분'}
function dayTimeSummary(now=new Date()){const stats=dayActivityStats(activityIntervals(data,now),date,now);if(!stats.sumMinutes)return '';return `<span>활동별 누적 <b>${durationLabel(stats.sumMinutes)}</b></span><span>실제 경과 <b>${durationLabel(stats.elapsedMinutes)}</b></span>`}
function visibleDayRecords(now=new Date()){return dayVisibleRecords(data,date,now)}
function longRunNote(l,interval){if(!isLongRunning(interval))return '';const ask=longRunNeedsConfirm(l,interval);return `<div class="long-run-note"><span class="ongoing-badge"><i></i>장시간 진행 중</span>${ask?`<span class="row-actions">${btn('계속 진행','ack-long-run',l.id,'small-button')}${btn('종료 시각 수정','edit-log',l.id,'small-button')}</span><small>8시간을 넘겼어요. 기록은 그대로 두고, 원하면 종료 시각만 고쳐요.</small>`:''}</div>`}
function ongoingFinishBar(){
 if(view!=='day'||date!==todayKey())return '';
 const ongoing=ongoingActivityLogs();
 const l=resolvePrimaryActivity(ongoing,preferredPrimaryId());
 if(!l)return '';
 const interval=activityIntervals(data).get(l.id);
 const summary=activitySummaryLabel(l);
 const subtitle=[l.date!==date?l.date+'부터':'',summary||recordKindLabel(l.kind)].filter(Boolean).join(' · ');
 const others=ongoing.filter(x=>x.id!==l.id);
 const switcher=others.length?`<div class="ongoing-primary-switch" role="group" aria-label="대표 활동 바꾸기">${others.map(o=>btn('대표 · '+activityTitle(o,18,{ongoing:true}),'set-primary-activity',o.id,'small-button ongoing-primary-btn')).join('')}</div>`:'';
 const count=ongoing.length>1?`<small class="ongoing-count">진행 중 ${ongoing.length}개 · 대표만 크게 보여요</small>`:'';
 const badge=isLongRunning(interval)?'장시간 진행 중':'진행 중';
 return `<div class="ongoing-finish-bar" role="region" aria-label="진행 중인 활동"><div class="ongoing-finish-copy"><span class="ongoing-badge"><i></i>${badge}</span><div><strong>${esc(activityTitle(l,42,{ongoing:true}))}</strong><small>${esc(subtitle)}</small>${count}</div></div><div class="ongoing-finish-actions">${longRunNeedsConfirm(l,interval)?btn('계속 진행','ack-long-run',l.id,'small-button'):''}${switcher}${btn('■ 끝내기','finish-activity',l.id,'primary finish-activity')}</div></div>`;
}
function workoutFeeling(l){
 const f=l.workoutFeedback;
 // Muscle feeling fits strength sessions; keep showing if feedback already exists.
 if(!f&&!workoutHasStrength(l.text))return '';
 return `<div class="workout-feeling">${workoutRestsSummary(l)}${f?`<small>직접 느낀 자극: ${f.muscles.length?esc(f.muscles.map(n=>muscleLabels[n]||n).join(' · ')):'미입력'}${f.effort?' · 힘듦 '+f.effort+'/5':''}${f.soreness?' · 근육통 '+esc(f.soreness):''}</small>${f.note?`<p>${esc(f.note)}</p>`:''}`:''}${!l.legacy&&!l.sourceId?btn(f?'운동 느낌 수정':'운동 느낌 남기기','workout-feeling',l.id,'small-button'):''}</div>`;
}
function expectedMuscles(log,index='all'){const rows=workoutSession(log.text).exercises;return [...new Set((index==='all'?rows:rows.filter((_,i)=>i===Number(index))).flatMap(r=>exerciseMuscles(r.name)))]}
function feelingExerciseKey(index){return index==='all'||index==null||index===''?'all':String(index)}
function stashFeelingMuscles(form){const map=JSON.parse(form.dataset.feelingMuscles||'{}');map[feelingExerciseKey(form.dataset.exercise)]=new FormData(form).getAll('muscles');form.dataset.feelingMuscles=JSON.stringify(map);return map}
function loadFeelingMuscles(form,key){const map=JSON.parse(form.dataset.feelingMuscles||'{}');const selected=map[feelingExerciseKey(key)]||[];form.querySelectorAll('[name=muscles]').forEach(input=>{input.checked=selected.includes(input.value)});return selected}
function paintMuscleMap(){const form=$('#editor [data-form=workout-feeling]');if(!form)return;const log=data.logs.find(l=>l.id===form.dataset.id);if(!log)return;const expected=expectedMuscles(log,form.dataset.exercise||'all'),selected=new FormData(form).getAll('muscles');const host=form.querySelector('#muscle-map-host');host.querySelectorAll('[data-muscle]').forEach(region=>{const name=region.dataset.muscle;region.classList.toggle('expected',isExpectedMuscle(name,expected));region.classList.toggle('felt',selected.includes(name));region.setAttribute('aria-pressed',String(selected.includes(name)))});host.querySelector('.muscle-map-caption').innerHTML=selectedMuscleSummary(selected);host.querySelector('.muscle-map-expected').textContent='예상 사용 부위: '+(expected.length?expected.map(n=>muscleLabels[n]).join(' · '):'알려진 부위 없음');form.querySelectorAll('[data-act=muscle-exercise]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.id===(form.dataset.exercise||'all'))))}
function toggleMuscle(name){const form=$('#editor [data-form=workout-feeling]');const input=[...document.querySelectorAll('#editor [name=muscles]')].find(e=>e.value===name);if(!input)return;input.checked=!input.checked;if(form)stashFeelingMuscles(form);paintMuscleMap()}
async function workoutFeelingEditor(id){const l=data.logs.find(l=>l.id===id&&l.kind==='운동'&&!l.sourceId);if(!l)return;const f=l.workoutFeedback||{muscles:[],effort:null,soreness:'',note:''},rows=workoutSession(l.text).exercises,feelingMap=feelingMusclesState(f),selected=feelingMap.all||[],expected=expectedMuscles(l);await openEditor('운동 느낌',`<form data-form="workout-feeling" data-id="${esc(id)}" data-exercise="all" data-feeling-muscles="${esc(JSON.stringify(feelingMap))}" data-original="${esc(JSON.stringify(l))}"><p>${l.date} · ${esc(l.text.split('\n')[0])}</p><fieldset><legend>어디에 자극이 느껴졌나요?</legend><p class="hint">근육 이름을 몰라도 앞·뒤 그림의 위치를 누르면 돼요. 다시 누르면 선택이 풀려요. 종목 탭을 바꾸면 그 종목의 자극만 따로 고를 수 있어요.</p><div class="muscle-exercise-tabs" aria-label="종목별 자극 부위"><button type="button" data-act="muscle-exercise" data-id="all" aria-pressed="true">전체 운동</button>${rows.map((r,i)=>`<button type="button" data-act="muscle-exercise" data-id="${i}" aria-pressed="false">${esc(r.name)}</button>`).join('')}</div><div id="muscle-map-host">${muscleMap(expected,selected)}</div>${expected.length?'':'<p class="hint">인식한 종목의 근육 정보가 없어 예상 부위는 표시하지 않았어요.</p>'}<details><summary>부위 이름으로 선택</summary><div class="muscle-choices">${muscleNames.map(name=>`<label><input type="checkbox" name="muscles" value="${name}" ${selected.includes(name)?'checked':''}>${muscleDetails[name]||muscleLabels[name]}</label>`).join('')}</div></details><p class="hint">예상 부위는 일반적인 사용 근육이며 그곳에만 자극이 와야 한다는 뜻은 아니에요. 그림은 위치를 단순화했어요. 허벅지 바깥쪽은 느낀 위치이며 특정 근육을 뜻하지 않아요. 선택하면 아래에 근육 이름이 나와요.</p></fieldset><label>운동 직후 힘듦 (선택)<select name="effort"><option value="">기록 안 함</option>${[1,2,3,4,5].map(n=>`<option value="${n}" ${f.effort===n?'selected':''}>${n} · ${['아주 가벼움','가벼움','보통','힘듦','매우 힘듦'][n-1]}</option>`).join('')}</select></label><label>근육통 느낌 (선택)<select name="soreness">${['','없음','약함','큼'].map(v=>`<option value="${v}" ${f.soreness===v?'selected':''}>${v||'기록 안 함'}</option>`).join('')}</select></label><label>메모<textarea name="note" maxlength="500" rows="3">${esc(f.note)}</textarea></label><p class="hint">네가 운동 후 느낀 점을 기록해요. 종목에서 추정한 사용 근육이나 회복 완료 판정과는 구분해요.</p><p class="error" id="form-error" role="alert"></p><button class="primary">운동 느낌 저장</button>${l.workoutFeedback?btn('느낌 기록 삭제','delete-workout-feeling',id,'danger'):''}</form>`)}
function workoutEnergy(log){if(hasFullHealthMeasurement(log))return '';const c=strengthCalories(data,log),summary=c.low!==undefined?`${c.partial?'유산소 부분 합계':'예상 소모'} ${c.low===c.high?c.low:c.low+'~'+c.high} kcal · ${c.minutes}분 · 체중 ${c.weight}kg (${c.weightDate})`:c.reason;return `<div class="workout-energy"><small>${esc(summary)}</small>${c.low!==undefined?`<details><summary>계산 기준</summary><small>${esc(c.note||'근력 운동 3.5~6 MET 범위')} · 휴식대사 포함 추정치이며 실제 소모량과 다를 수 있어요.</small><p><a href="https://pacompendium.com/conditioning-exercise/" target="_blank" rel="noopener noreferrer">2024 운동 강도 기준</a> · <a href="https://pacompendium.com/walking/" target="_blank" rel="noopener noreferrer">걷기 기준</a></p></details>`:''}${c.missing==='weight'?btn('운동일 체중 입력','fitness-profile',log.date,'small-button'):c.missing==='time'&&!log.sourceId&&!log.legacy?btn('운동 시간 확인','edit-log',log.id,'small-button'):''}</div>`}
function mealExpenseFields(values={},allowSplit=false){return `<div class="meal-expense"><label>쓴 금액 (원 · 선택)<input name="mealAmount" type="number" min="1" max="1000000000000" step="1" value="${esc(values.mealAmount??'')}" placeholder="예: 9000"></label><details ${values.mealMerchant||values.mealPayment?'open':''}><summary>가게 · 결제수단 · 분류</summary><div class="meal-expense-details">${field('mealMerchant','가게 (선택)',values.mealMerchant||'','text','maxlength="200" placeholder="비우면 식사 내용으로 기록"')}${field('mealPayment','결제수단 (선택)',values.mealPayment||'','text','maxlength="200" list="payment-methods" placeholder="온누리상품권 등 직접 입력 가능"')}${field('mealCategory','가계부 분류',values.mealCategory||'식비','text','maxlength="200"')}</div></details>${allowSplit?paymentSplitFields(values.splits,esc):''}<p class="hint">금액을 넣으면 식사와 가계부에 한 번에 남겨요. 영수증을 따로 등록했다면 금액은 비우고, 저장한 식사에서 ‘기존 지출 연결’을 눌러주세요.</p></div>`}
function captureView(){const draft=drafts[date]||{};const text=draft.text||'';const kind=draft.manualKind? (draft.kind||captureKind) : (text.trim()?classifyActivity(text):(draft.kind||captureKind));captureKind=kind;const cats=['일상','식사','운동','업무','휴식','감정','공부'];const mode=draft.mode||'activity';return `<section class="card capture" aria-labelledby="capture-heading"><div class="card-body"><div class="capture-heading"><span class="capture-symbol" aria-hidden="true">＋</span><div><h2 id="capture-heading">활동 기록</h2><p>지금 무엇을 하고 있는지 한 줄로 남겨요.</p></div><small>${date===todayKey()?'오늘 · ':''}${date}</small></div><form data-form="capture"><label class="capture-text-label visually-hidden" for="capture-text">지금 뭐 하고 있어?</label><textarea name="text" id="capture-text" rows="${kind==='운동'?5:2}" maxlength="5000" placeholder="지금 뭐 하고 있어?" aria-label="지금 뭐 하고 있어?"></textarea><div class="capture-action-bar"><div class="capture-action-modes">${captureMode(mode)}</div><span id="capture-kind-badge" class="capture-kind-badge" title="${draft.manualKind?'직접 선택한 분류':'자동 분류 제안'}">${kind}</span><button class="primary capture-submit" type="submit">${captureSubmitLabel(mode)}</button></div><input type="hidden" name="kind" id="capture-kind" value="${kind}"><details class="capture-extra-settings"><summary>추가 설정</summary><div class="capture-categories" role="group" aria-label="기록 카테고리">${cats.map(k=>`<button type="button" data-act="capture-category" data-id="${k}" class="${kind===k?'selected':''}" aria-pressed="${kind===k}">${k}</button>`).join('')}</div><div class="capture-options"><label>시작 시간<input id="capture-time" name="time" type="time" value="${timeNow()}"></label>${btn('현재 시각','capture-now','','small-button')}</div><div class="capture-end-fields" id="capture-end-fields" ${mode==='memo'?'hidden':''}><label>종료 날짜 (선택)<input id="capture-end-date" name="endDate" type="date" value="${esc(draft.endDate||'')}"></label><label>종료 시간 (선택)<input id="capture-end-time" name="endTime" type="time" value="${esc(draft.endTime||'')}"></label><p class="hint">이미 끝난 활동만 적어요. 비우면 진행 중으로 저장돼요. 날짜가 바뀌면 종료 날짜를 맞춰 주세요.</p></div>${photoField('capture',draft.photos||[])}<div class="capture-kind-panel" data-kind-panel="식사" ${kind==='식사'?'':'hidden'}><details class="recent-meals"><summary>최근 식사 불러오기</summary><p class="hint">내용과 영양정보만 불러와요. 먹은 양을 확인하고 기록 저장을 눌러주세요. 결제금액·영수증·사진은 복사하지 않아요.</p>${recentMeals(data.logs,date).map(meal=>`<article class="money-row"><div><small>${esc(meal.date)} ${esc(meal.time||'')}</small><p>${esc(meal.text.slice(0,120))}${meal.text.length>120?'…':''}</p>${meal.nutrition?`<small>${esc(nutritionText(meal.nutrition))}</small>`:''}</div>${btn('이 식사 불러오기','reuse-meal',meal.id,'small-button')}</article>`).join('')||'<p class="empty">식사를 남기면 최근 기록을 여기서 다시 불러올 수 있어요.</p>'}</details>${mealExpenseFields(draft)+nutritionFields(Object.fromEntries(nutritionKeys.map(k=>[k,draft['meal'+k]??''])),esc)}</div><div class="capture-kind-panel" data-kind-panel="운동" ${kind==='운동'?'':'hidden'}><p class="hint">한 번의 운동을 한 기록에 · 종목마다 한 줄씩 적어요.<br>근력: kg 횟수 세트 / 마이마운틴: 각도 속도 분 / 러닝머신·천계: 속도 분<br>세트 완료 → 같은 자리의 다음 세트 시작 → 다시 세트 완료로 이어가요. 목표 초 시계는 필요할 때만 고르면 돼요.</p><div id="workout-sets-host" class="workout-sets-host">${workoutSetsMarkup(text,{plan:draft.workoutPlan||'',source:'capture',live:date===todayKey()})}</div>${workoutAppendOutside('capture','',text,draft.workoutPlan||'')}${workoutPickerDetails('capture','',{extra:btn('↶ 지난 운동 불러오기','previous-workout','','small-button')})}${workoutVideoShelf()}${watchGuide()}</div><div class="capture-kind-panel" data-kind-panel="favorites" ${['식사','운동'].includes(kind)?'':'hidden'}><div class="capture-favorites"><details><summary>즐겨찾기</summary>${btn('☆ 현재 내용 저장','favorite-capture','','small-button')}${btn('전체 보기','view-favorites','','small-button')}</details>${recommendedFavorites(data.favorites,kind,date).slice(0,5).map(t=>btn((favoriteMatchesDay(t,date)?'추천 · ':'')+esc(t.title),'use-favorite',t.id,'small-button')).join('')}</div></div><details class="capture-help"><summary>기록 방법</summary><p class="hint">${future()?'미래 계획은 일정으로 추가해요.':'활동 시작은 진행 중이 있을 때만 종료 여부를 물어요. 짧은 기록은 진행 중 활동을 건드리지 않아요.'}</p></details></details><p id="capture-preview" class="hint"></p><p class="hint capture-draft-note">작성 중인 내용은 이 탭에 임시 보관돼요. 기록을 누르면 정식 기록이 돼요.</p></form></div></section>`}
function recordRows(records){const intervals=activityIntervals(data);return records.map(l=>`<article class="log-row"><time>${l.date!==date?l.date+'<br>':''}${esc(activityTimeLabel(l,intervals.get(l.id)))}</time><div class="log-content"><div class="log-topline"><small>${esc(recordKindLabel(l.kind))}${l.sourceId?' · 연결된 기록':''}</small><div class="log-actions">${l.sourceId?btn('실행 보기','view-day',l.date,'small-button'):btn('수정',l.money&&l.kind!=='식사'?'edit-money':l.legacy?'edit-legacy':'edit-log',l.id,'small-button')}${!l.sourceId&&['식사','운동'].includes(l.kind)&&l.text?btn('☆ 저장','favorite-log',l.id,'small-button'):''}${!l.sourceId?btn('삭제',l.legacy?'delete-legacy':'delete-log',l.id,'small-button',originalAttribute(esc,l.legacy?data.exercises.find(e=>e.id===l.id):l)):''}</div></div>${workoutBody(l)}${photoGallery(l.photos)}</div></article>`).join('')||empty('아직 실제 활동 기록이 없어요.')}
function dayStrip(){const start=new Date(date+'T12:00:00');start.setDate(start.getDate()-((start.getDay()+6)%7));return `<div class="day-strip" aria-label="이번 주 날짜">${Array.from({length:7},(_,i)=>{const d=new Date(start);d.setDate(d.getDate()+i);const k=todayKey(d),has=data.events.some(e=>e.date===k)||recordsForDate(data,k).length||routinesForDate(data,k).length;return `<button type="button" data-act="open-day" data-id="${k}" class="${date===k?'current':''} ${k===todayKey()?'is-today':''}" aria-label="${k}"><small>${weekdays[d.getDay()]}</small><span>${d.getDate()}</span><i class="${has?'has-plan':''}"></i></button>`}).join('')}</div>`}
function planExecutions(records){return records.length?`<details class="plan-executions"><summary>실행 기록 ${records.length}건</summary>${records.map(l=>`<div><small>${l.time||'시간 미기록'}</small><p>${esc(l.text)}</p>${photoGallery(l.photos)}</div>`).join('')}</details>`:''}
function agendaActivity(l,intervals,{sessionHosted=false}={}){const interval=intervals.get(l.id);const stickyCovers=date===todayKey()&&primaryOngoingActivity()?.id===l.id;const started=l.date!==date?` · ${esc(l.date)} 시작`:'';return `<article class="agenda-activity ${interval?.ongoing?'activity-ongoing':''}" data-activity-id="${esc(l.id)}"><div class="agenda-activity-header"><small>실제 · ${esc(recordKindLabel(l.kind))}${l.memo?' · 메모':''}${started}</small>${interval?.ongoing?`<span class="ongoing-badge"><i></i>${isLongRunning(interval)?'장시간 진행 중':'진행 중'}</span>`:''}${!l.sourceId?btn('수정',l.money&&l.kind!=='식사'?'edit-money':l.legacy?'edit-legacy':'edit-log',l.id,'small-button'):'<span class="activity-linked-label">실행 기록</span>'}</div>${interval?`<div class="activity-range" data-range-id="${esc(l.id)}">${esc(activityTimeLabel(l,interval))}</div>${longRunNote(l,interval)}${interval.ongoing&&!stickyCovers?btn('■ 활동 끝내기','finish-activity',l.id,'small-button finish-activity'):''}`:''}${workoutBody(l,{compact:sessionHosted})}${photoGallery(l.photos)}</article>`}
function agendaItem(item,intervals,liveWorkoutId=''){
 let html='';if(item.type==='event'){const e=item.event,actualStart=e.actualStart||item.executionRecords.find(l=>l.sourceId==='event-start:'+e.id)?.time,actualEnd=e.actualEnd||item.executionRecords.find(l=>l.sourceId==='event-end:'+e.id)?.time;html=eventCard({...e,actualStart,actualEnd},true)+planExecutions(item.executionRecords)}
 if(item.type==='routine'){const r=item.routine,status=r.run?.status||'pending',shown=shownStatusAttribute(status);html=`<article class="agenda-routine ${status}"><small>계획 · 루틴 · ${stateName(r.run?.status)}</small><button class="text-button" data-act="focus-routine" data-id="${esc(r.id)}">${esc(r.title)}</button><p>${esc(r.steps.map(s=>s.title).join(' → '))}</p>${r.run?.startedAt||r.run?.endedAt?`<p class="agenda-actual-time">실제 ${r.run.startedAt?'시작 '+r.run.startedAt:''} ${r.run.endedAt?'완료 '+r.run.endedAt:''}</p>`:''}${!future()?`<div class="row-actions">${!r.run||r.run.status==='pending'?btn('지금 시작','routine-start',r.id,'',shown):r.run.status==='doing'?btn('모두 완료','routine-done',r.id,'',shown):''}</div>`:''}${planExecutions(item.executionRecords)}</article>`}
 if(item.type==='activity')html=agendaActivity(item.record,intervals,{sessionHosted:!!liveWorkoutId&&item.record.id===liveWorkoutId});
 return `<div class="agenda-entry ${item.type==='activity'?'actual-entry':'planned-entry'}" ${isTime(item.time)?`data-agenda-time="${item.time}"`:''} data-agenda-type="${item.type}" data-agenda-id="${esc(item.id)}"><time>${isTime(item.time)?(item.record?.timeEstimated?'약 ':'')+item.time:'—'}</time><div>${html}</div></div>`;
}
function dayAgenda(){
 const intervals=activityIntervals(data),{timed,unscheduledPlans,untimedRecords,carried}=buildDayAgenda(data,date),hasItems=timed.length||unscheduledPlans.length||untimedRecords.length||carried.length;
 const liveWorkoutId=date===todayKey()?ongoingWorkoutSession()?.id||'':'';
 const now=date===todayKey()?`<div class="agenda-now"><time>${timeNow()}</time><span></span></div>`:'';let inserted=false;
 const rows=timed.map(item=>{const line=now&&!inserted&&item.time>timeNow()?(inserted=true,now):'';return line+agendaItem(item,intervals,liveWorkoutId)}).join('');
 const carriedSection=carried.length?`<section class="agenda-untimed agenda-carried" aria-label="이어지는 활동"><h3>이어지는 활동</h3><p class="hint">이전 날짜에 시작해 아직 끝나지 않았어요. 기록은 시작 날짜에 그대로 있어요.</p>${carried.map(item=>agendaItem(item,intervals,liveWorkoutId)).join('')}</section>`:'';
 return `<div class="day-agenda"><div class="agenda-legend"><span>계획</span><span class="actual-legend">실제 활동</span></div>${!hasItems?empty('계획한 일정과 실제 활동을 시간순으로 함께 볼 수 있어요.'):''}${carriedSection}<div class="agenda-timed">${rows}${now&&!inserted?now:''}</div>${unscheduledPlans.length?`<section class="agenda-untimed"><h3>시간 미정 계획</h3>${unscheduledPlans.map(item=>agendaItem(item,intervals,liveWorkoutId)).join('')}</section>`:''}${untimedRecords.length?`<section class="agenda-untimed"><h3>시간 미기록</h3><p>시간을 적지 않은 실제 활동이에요.</p>${untimedRecords.map(item=>agendaItem(item,intervals,liveWorkoutId)).join('')}</section>`:''}</div>`;
}
function activityRecordList(records){return `<details class="card activity-record-list" data-count="${records.length}" ${activityListOpen?'open':''}><summary><span>활동 기록</span><small>${records.length}건 · ${activityListOpen?'접기':'펼치기'}</small></summary><div class="card-body"><p class="activity-records-hint">시간표에 표시한 실제 활동의 원본 기록이에요.${records.length>8?' 최근 8개를 표시해요.':''}</p>${recordRows(records.slice(-8).reverse())}<div class="row-actions">${btn('전체 기록 보기','view-history','','text-link')}</div></div></details>`}
function weekActivityStrip(){const days=weekTimeline(data,date,todayKey());const marked=days.filter(d=>!d.future&&(d.activity||d.diary||d.photos)).length;return `<div class="dashboard-week"><div class="row dashboard-week-head"><details class="dashboard-week-fold"><summary>이번 주 돌아보기 · ${marked}일 기록</summary><div class="week-memory-days">${days.map((d,i)=>{const labels=[d.activity?'활동':'',d.diary?'일기':'',d.photos?'사진':''].filter(Boolean);return `<button type="button" data-act="open-day" data-id="${d.date}" class="${d.date===date?'selected-day':''}" aria-label="${d.date} ${d.future?'예정':labels.join('·')||'기록 없음'}"><small>${['월','화','수','목','금','토','일'][i]}</small><strong>${Number(d.date.slice(8))}</strong><span class="memory-marks">${d.future?'<small>예정</small>':labels.map(label=>`<i class="memory-${label}" title="${label}">${label}</i>`).join('')||'<small>—</small>'}</span></button>`}).join('')}</div><p class="hint">활동·일기·사진이 있는 날을 표시해요. 날짜를 눌러 다시 볼 수 있어요.</p></details>${btn('주간 회고 →','view-review','','text-link')}</div></div>`}
function dashboardReminders(){const remaining=sortTasks(data.tasks.filter(t=>!t.done&&!isGoalTask(t)&&(date<=todayKey()||t.dueDate===date)));return `${remaining.slice(0,5).map(t=>taskRow(t,false)).join('')||empty('남은 할 일이 없어요.')}<div class="row-actions">${btn('＋ 할 일 추가','new-task-day')}${btn('전체 보기 · '+remaining.length,'view-tasks')}</div>${remaining.length>5?'<p class="hint">가까운 기한부터 5개를 표시해요.</p>':''}`}
function dashboardHeading(label,description,kind,action=''){return `<div class="card-head"><h2 class="dashboard-heading ${kind}">${label}</h2><small>${description}</small>${action}</div>`}
function lifeAsset(file){return `${import.meta.env.BASE_URL}life/${file}`}
function lifeBgStyle(file){return `background-image:url('${lifeAsset(file)}')`}
function classicDiaryFold(){
 const text=(data.diary[date]?.entry||data.diary[date]?.note||'').trim();
 const summary=text?`일기 · ${esc(text.slice(0,36))}${text.length>36?'…':''}`:'일기 · 하루 마감';
 const preview=esc(text||'기억하고 싶은 순간을 남겨보세요.');
 return `<details class="classic-diary-fold"><summary>${summary}</summary><div class="day-memo">${icon('diary')}<div><small>일기 · 하루 마감</small><p class="diary-preview">${preview}</p>${btn('하루 돌아보기 →','view-diary','','text-link')}</div></div></details>`;
}
function dayWorkspace(events,routines,records,liveWorkout){
 return `<div class="daily-workspace restored-dashboard"><div class="stack record-column">${liveWorkout?liveWorkoutSessionCard(liveWorkout):''}${date>todayKey()?planningView():captureView()}${activityRecordList(records)}</div><section class="card schedule-column dashboard-panel">${dashboardHeading('오늘의 흐름','계획 + 실제 기록','plan',btn('＋ 일정 추가','new-event'))}<div class="card-body">${dayAgenda()}${classicDiaryFold()}</div></section><section class="card habit-column dashboard-panel">${dashboardHeading('루틴','매일의 반복','routine',btn('설정','view-routines'))}<div class="card-body">${routines.map(routineCard).join('')||empty('반복할 생활을 한 번 설정해두세요.')}<div class="dashboard-reminders"><h2 class="dashboard-heading reminders">할 일</h2>${dashboardReminders()}</div>${weekActivityStrip()}</div></section></div>`;
}
function dayOverviewClassic({done,events,checked,steps,records,due}){
 return `<div class="day-overview"><span>일정 <b>${done} / ${events.length}</b></span><span>루틴 <b>${checked} / ${steps}</b></span><span>기록 <b>${records.length}</b></span><span>할 일 <b>${due}</b></span>${dayTimeSummary()}${btn(date>todayKey()?'＋ 할 일 계획':'＋ 활동 기록','focus-capture','','primary dashboard-record-shortcut')}${btn('내일 계획','plan-tomorrow')}${btn(studyEntryLabel(data.logs,todayKey()),'view-study')}</div>`;
}
function lifeDayHeader(){
 const label=new Date(date+'T12:00:00').toLocaleDateString('ko-KR',{month:'long',day:'numeric',weekday:'short'});
 const onToday=date===todayKey();
 const pillLabel=onToday?'오늘':new Date(date+'T12:00:00').toLocaleDateString('ko-KR',{month:'long',day:'numeric'});
 return `<header class="life-day-header">
  <div class="life-day-intro">
   <p class="life-day-kicker">${esc(label)}</p>
   <h2 class="life-day-title">나의 하루</h2>
   <p class="life-day-motto">조금씩, 꾸준히. 오늘도 나다운 하루를 만들어요.</p>
   ${dayTimeSummary()?`<p class="hint life-time-summary">${dayTimeSummary()}</p>`:''}
  </div>
  <div class="life-day-tools">
   <div class="life-date-pill" role="group" aria-label="날짜 이동">${btn('‹','prev','','life-nav','aria-label="이전 날짜"')}<span class="life-date-pill-label">${esc(pillLabel)}</span>${btn('›','next','','life-nav','aria-label="다음 날짜"')}</div>
   ${onToday?'':btn('오늘','today','','life-today-jump','aria-label="오늘로 이동"')}
   ${btn(date>todayKey()?'＋ 할 일 계획':'＋ 빠른 기록','focus-capture','','life-quick-record')}
  </div>
 </header>`;
}
function lifeFeatureCard(liveWorkout,records){
 const latest=records.slice().reverse().find(Boolean);
 if(liveWorkout){
  const summary=activitySummaryLabel(liveWorkout)||'';
  return `<article class="life-feature" style="${lifeBgStyle('activity-hero.jpg')}"><div class="life-feature-copy"><small>진행 중 · ${esc(recordKindLabel(liveWorkout.kind))}</small><strong>${esc(activityTitle(liveWorkout,48,{ongoing:true}))}</strong><p>${esc(summary||'세트와 휴식을 아래에서 이어서 남겨요.')}</p></div></article>`;
 }
 if(latest){
  const line=(latest.text||'').split('\n')[0].slice(0,42)||recordKindLabel(latest.kind);
  const earlier=latest.date&&latest.date!==date;
  return `<article class="life-feature" style="${lifeBgStyle('activity-hero.jpg')}"><div class="life-feature-copy"><small>${esc(recordKindLabel(latest.kind))}${earlier?' · '+esc(latest.date):''}${latest.time?' · '+esc(latest.time):''}</small><strong>${esc(line)}</strong><p>${latest.photos?.length?`사진 ${latest.photos.length}장 · `:''}${earlier?esc(latest.date)+'부터 이어지는 기록이에요.':'오늘 남긴 기록이에요.'}</p></div></article>`;
 }
 return `<article class="life-feature" style="${lifeBgStyle('activity-hero.jpg')}"><div class="life-feature-copy"><small>활동 기록</small><strong>지금 하고 있는 일을 남겨보세요</strong><p>한 줄로 시작하고, 자세한 설정은 아래에서 열어요.</p></div></article>`;
}
function lifeTimeline(records){
 const rows=records.slice(-5).reverse();
 if(!rows.length)return `<p class="life-empty">아직 실제 활동 기록이 없어요.</p>`;
 const intervals=activityIntervals(data);
 return `<div class="life-timeline">${rows.map(l=>{const line=(l.text||'').split('\n')[0].slice(0,72)||'내용 없는 기록';const ongoing=!!intervals.get(l.id)?.ongoing;const started=l.date&&l.date!==date?` · ${esc(l.date.slice(5))} 시작`:'';return `<article class="life-timeline-item"><time>${esc(l.time||'—')}</time><div><span class="life-chip">${esc(recordKindLabel(l.kind))}${started}${ongoing?' · 진행 중':''}${l.photos?.length?' · 사진':''}</span><p>${esc(line)}</p></div></article>`}).join('')}</div><div class="life-inline-links">${btn('전체 기록 보기','view-history','','text-link')}</div>`;
}
function lifeRoutinePanel(routines){
 if(!routines.length)return `<p class="life-empty">반복할 생활을 한 번 설정해두세요.</p>${btn('루틴 설정','view-routines','','life-soft-btn')}`;
 const disabled=future();
 const items=routines.flatMap(r=>r.steps.map(s=>{
  const done=!!r.run?.checked.includes(s.id);
  return `<div class="life-routine-item ${done?'is-done':''}"><label><input type="checkbox" data-step="${esc(s.id)}" data-routine="${esc(r.id)}" ${shownCheckedAttribute(done)} ${done?'checked':''} ${disabled?'disabled':''}><span>${esc(s.title)}</span></label></div>`;
 }));
 return `<div class="life-routine-list">${items.join('')}</div><div class="life-inline-links">${btn('루틴 상세','view-routines','','text-link')}</div>`;
}
function lifeQuoteCard(){
 const d=data.diary[date]||{};
 const text=(d.note||d.entry||'').trim();
 return `<section class="life-quote" style="${lifeBgStyle('sky-card.jpg')}"><div class="life-quote-body"><small>오늘의 한 줄</small><div class="life-quote-mark" aria-hidden="true">“</div><p>${text?esc(text.slice(0,160))+(text.length>160?'…':''):'기억하고 싶은 순간을 한 줄로 남겨보세요.'}</p><div class="life-quote-actions">${btn('하루 돌아보기 →','view-diary','','text-link')}</div></div></section>`;
}
function lifeLiveWorkoutCard(l){
 const interval=activityIntervals(data).get(l.id);
 const summary=activitySummaryLabel(l);
 return `<section class="life-live-card activity-ongoing" data-activity-id="${esc(l.id)}" data-workout-log="${esc(l.id)}" ${originalAttribute(esc,l)} aria-labelledby="life-live-heading">
  <div class="life-live-top"><div><small>진행 중 운동</small><h3 id="life-live-heading">${esc(activityTitle(l,52,{ongoing:true}))}</h3><p>${esc(activityTimeLabel(l,interval))}${summary?' · '+esc(summary):''}</p></div><span class="ongoing-badge"><i></i>진행 중</span></div>
  <details class="life-fold"><summary>세트 · 휴식 · 한 줄 추가</summary><div class="life-fold-body"><div class="workout-sets-host">${workoutSetsMarkup(l.text,{plan:l.workoutPlan||'',source:'log',logId:l.id,live:date===todayKey()})}</div>${workoutSessionFollowup(l,{live:date===todayKey()})}</div></details>
  <details class="life-fold"><summary>입력 원문</summary><p class="life-fold-body">${esc(l.text)}</p></details>
 </section>`;
}
function captureViewLife(){
 const draft=drafts[date]||{};
 const text=draft.text||'';
 const kind=draft.manualKind?(draft.kind||captureKind):(text.trim()?classifyActivity(text):(draft.kind||captureKind));
 captureKind=kind;
 const cats=['일상','식사','운동','업무','휴식','감정','공부'];
 const mode=draft.mode||'activity';
 return `<section class="life-capture" aria-labelledby="life-capture-heading">
  <h3 id="life-capture-heading" class="visually-hidden">활동 기록</h3>
  <form data-form="capture" class="life-capture-form">
   <div class="life-capture-input">
    <label class="visually-hidden" for="capture-text">지금 뭐 하고 있어?</label>
    <textarea name="text" id="capture-text" rows="2" maxlength="5000" placeholder="지금 뭐 하고 있어?" aria-label="지금 뭐 하고 있어?"></textarea>
    <button type="button" class="life-capture-cam" data-act="choose-photo" data-target="capture" data-read="" data-source="library" aria-label="사진 추가">📷</button>
   </div>
   <div class="life-capture-tiles" role="group" aria-label="빠른 기록">
    <label class="life-tile life-tile-mint"><input type="radio" name="mode" value="activity" ${mode!=='memo'?'checked':''}><span>▶ 활동 시작</span></label>
    <label class="life-tile life-tile-sky"><input type="radio" name="mode" value="memo" ${mode==='memo'?'checked':''}><span>＋ 짧은 기록</span></label>
    <button type="button" class="life-tile life-tile-leaf" data-act="choose-photo" data-target="capture" data-source="camera"><span>사진</span></button>
    <button type="submit" class="life-tile life-tile-lemon capture-submit"><span>${captureSubmitLabel(mode)}</span></button>
   </div>
   <input type="hidden" name="kind" id="capture-kind" value="${kind}">
   <div class="life-capture-meta"><span id="capture-kind-badge" class="life-chip" title="${draft.manualKind?'직접 선택한 분류':'자동 분류 제안'}">${kind}</span><span id="capture-preview" class="hint"></span></div>
   <details class="life-fold capture-extra-settings"><summary>추가 설정 · 분류 · 시간 · 사진 · 운동</summary>
    <div class="life-fold-body">
     <div class="capture-categories" role="group" aria-label="기록 카테고리">${cats.map(k=>`<button type="button" data-act="capture-category" data-id="${k}" class="${kind===k?'selected':''}" aria-pressed="${kind===k}">${k}</button>`).join('')}</div>
     <div class="capture-options"><label>시작 시간<input id="capture-time" name="time" type="time" value="${timeNow()}"></label>${btn('현재 시각','capture-now','','small-button')}</div>
     <div class="capture-end-fields" id="capture-end-fields" ${mode==='memo'?'hidden':''}><label>종료 날짜 (선택)<input id="capture-end-date" name="endDate" type="date" value="${esc(draft.endDate||'')}"></label><label>종료 시간 (선택)<input id="capture-end-time" name="endTime" type="time" value="${esc(draft.endTime||'')}"></label></div>
     ${photoField('capture',draft.photos||[])}
     <div class="capture-kind-panel" data-kind-panel="식사" ${kind==='식사'?'':'hidden'}><details class="recent-meals"><summary>최근 식사 불러오기</summary>${recentMeals(data.logs,date).map(meal=>`<article class="money-row"><div><small>${esc(meal.date)} ${esc(meal.time||'')}</small><p>${esc(meal.text.slice(0,120))}</p></div>${btn('이 식사 불러오기','reuse-meal',meal.id,'small-button')}</article>`).join('')||'<p class="empty">식사 기록이 없어요.</p>'}</details>${mealExpenseFields(draft)+nutritionFields(Object.fromEntries(nutritionKeys.map(k=>[k,draft['meal'+k]??''])),esc)}</div>
     <div class="capture-kind-panel" data-kind-panel="운동" ${kind==='운동'?'':'hidden'}><div id="workout-sets-host" class="workout-sets-host">${workoutSetsMarkup(text,{plan:draft.workoutPlan||'',source:'capture',live:date===todayKey()})}</div>${workoutAppendOutside('capture','',text,draft.workoutPlan||'')}${workoutPickerDetails('capture','',{extra:btn('↶ 지난 운동 불러오기','previous-workout','','small-button')})}${workoutVideoShelf()}${watchGuide()}</div>
     <div class="capture-kind-panel" data-kind-panel="favorites" ${['식사','운동'].includes(kind)?'':'hidden'}><div class="capture-favorites">${btn('☆ 현재 내용 저장','favorite-capture','','small-button')}${btn('전체 보기','view-favorites','','small-button')}${recommendedFavorites(data.favorites,kind,date).slice(0,5).map(t=>btn((favoriteMatchesDay(t,date)?'추천 · ':'')+esc(t.title),'use-favorite',t.id,'small-button')).join('')}</div></div>
     <p class="hint capture-draft-note">작성 중인 내용은 이 탭에 임시 보관돼요.</p>
    </div>
   </details>
  </form>
 </section>`;
}
function lifeAgendaCard(){
 return `<section class="life-card life-schedule-card" aria-labelledby="life-schedule-title">
  <div class="life-card-head"><h2 id="life-schedule-title">오늘의 일정</h2>${btn('＋ 일정 추가','new-event','','life-soft-btn')}</div>
  <div class="life-card-body life-agenda-body">${dayAgenda()}</div>
 </section>`;
}
function dayViewLife({events,routines,records,done,checked,steps,due,liveWorkout}){
 const panel=dayProgressPanelHtml({esc,eventDone:done,eventTotal:events.length,routineDone:checked,routineTotal:steps,recordCount:records.length,taskDue:due});
 return `<div class="life-today" style="--life-activity-hero:url('${lifeAsset('activity-hero.jpg')}')">
  <img class="life-deco-leaves" src="${lifeAsset('leaves-corner.jpg')}" alt="" width="340" height="220" decoding="async">
  <div class="life-top">
  ${lifeDayHeader()}
  ${panel}
  </div>
  <div class="life-grid">
   <section class="life-card life-col-activity" aria-labelledby="life-activity-title">
    <div class="life-card-head"><h2 id="life-activity-title">오늘의 활동 기록</h2>${btn('공부','view-study','','life-soft-btn')}</div>
    ${lifeFeatureCard(liveWorkout,records)}
    <div class="life-card-body">
     ${liveWorkout?lifeLiveWorkoutCard(liveWorkout):''}
     ${date>todayKey()?planningView():captureViewLife()}
     ${lifeTimeline(records)}
    </div>
   </section>
   <div class="life-col-plan">
    ${lifeAgendaCard()}
    ${lifeQuoteCard()}
   </div>
   <div class="life-col-habit">
    <section class="life-card" aria-labelledby="life-routine-title">
     <div class="life-card-head"><h2 id="life-routine-title">오늘의 루틴</h2><small class="life-count-pill">${checked} / ${steps}</small></div>
     <div class="life-card-body">${lifeRoutinePanel(routines)}</div>
    </section>
    <section class="life-card" aria-labelledby="life-memo-title">
     <div class="life-card-head"><h2 id="life-memo-title">작은 메모</h2>${btn('＋ 메모 추가','new-task-day','','life-soft-btn')}</div>
     <div class="life-card-body"><div class="life-memo-list">${dashboardReminders()}</div><div class="life-footer-links">${weekActivityStrip()}</div></div>
    </section>
   </div>
  </div>
  <details class="life-fold life-health-fold"><summary>건강 요약</summary><div class="life-fold-body">${healthDayStrip(data,date,{btn})||'<p class="life-empty">표시할 건강 요약이 없어요.</p>'}</div></details>
 </div>`;
}
function dayView(){
 const events=data.events.filter(e=>e.date===date).sort((a,b)=>a.start.localeCompare(b.start)),routines=routinesForDate(data,date),records=visibleDayRecords();
 const steps=routines.reduce((n,r)=>n+r.steps.length,0),checked=routines.reduce((n,r)=>n+(r.run?.checked.length||0),0),done=events.filter(e=>e.status==='done').length,due=data.tasks.filter(t=>!t.done&&!isGoalTask(t)).length;
 const liveWorkout=date===todayKey()?ongoingWorkoutSession():null;
 const stats={events,routines,records,done,checked,steps,due,liveWorkout};
 if(uiDesign==='life')return `${dayViewLife(stats)}${ongoingFinishBar()}`;
 return `${dayStrip()}<div class="day-classic">${dayOverviewClassic({done,events,checked,steps,records,due})}${classicHealthFold()}${dayWorkspace(events,routines,records,liveWorkout)}</div>${ongoingFinishBar()}`;
}
function classicHealthFold(){
 const strip=healthDayStrip(data,date,{btn});
 if(!strip)return '';
 return `<details class="classic-health-fold"><summary>건강 요약</summary>${strip}</details>`;
}
function weekView(dashboard=false){const first=date.slice(0,7)+'-01',offset=(new Date(first+'T12:00:00').getDay()+6)%7,start=shiftDate(first,-offset);return `<div class="feature-toolbar"><h2>${date.slice(0,4)}년 ${Number(date.slice(5,7))}월</h2><div class="row-actions">${btn('이전 달','calendar-month','-1')}${btn('다음 달','calendar-month','1')}${btn('＋ 일정 추가','new-event','','primary')}</div></div><div class="plan-calendar">${['월','화','수','목','금','토','일'].map(d=>`<div class="calendar-weekday">${d}</div>`).join('')}${Array.from({length:42},(_,i)=>{const day=shiftDate(start,i),events=data.events.filter(e=>e.date===day).sort((a,b)=>a.start.localeCompare(b.start)),tasks=dashboard?[]:data.tasks.filter(t=>t.dueDate===day&&!t.done),dayRoutines=routinesForDate(data,day);return `<section class="calendar-cell ${day.slice(0,7)!==date.slice(0,7)?'other-month':''} ${day===todayKey()?'is-today':''} ${dashboard&&day===date?'is-selected':''}"><button class="calendar-date" data-act="${dashboard?'dashboard-date':'open-day'}" data-id="${day}" aria-label="${day} ${dashboard?'일정 선택':'계획 보기'}">${Number(day.slice(8))}</button>${events.map(e=>`<button class="calendar-event" data-act="edit-event" data-id="${e.id}"><small>${e.start}</small> ${esc(e.title)}</button>`).join('')}${tasks.slice(0,3).map(t=>`<button class="calendar-task" data-act="edit-task" data-id="${t.id}">□ ${esc(t.title)}</button>`).join('')}${tasks.length>3?`<small>할 일 +${tasks.length-3}</small>`:''}${dayRoutines.map(r=>`<button class="calendar-routine" data-act="${dashboard?'dashboard-date':'open-day'}" data-id="${day}" title="${esc(r.title)}">↻ ${esc(r.title)}</button>`).join('')}</section>`}).join('')}</div><p class="hint">${dashboard?'일정과 반복 루틴을 함께 표시해요. 날짜를 누르면 그날의 일정을 확인할 수 있어요.':'날짜를 누르면 그날의 계획을 추가할 수 있어요. 일정·날짜가 지정된 할 일·반복 루틴을 함께 표시해요.'}</p>`}
function planningView(){return card('미리 계획하기',`<p>${date}에 할 일을 한 줄에 하나씩 적어보세요.</p><form data-form="planning"><label>할 일<textarea id="plan-text" name="lines" rows="4" maxlength="10000" required placeholder="장보기&#10;운동하기"></textarea></label><button class="primary">할 일 추가</button>${btn('시간 있는 일정 추가','new-event')}</form><p class="hint">추가한 할 일은 옆의 할 일와 캘린더에서 확인·수정해요.</p>`)}
function goalsView(){const year=todayKey().slice(0,4),groups=[['올해 목표 '+year,'올해 목표'],['버킷리스트','버킷리스트']];return `<div class="flow-columns">${groups.map(([list,label])=>card(label,`<p class="hint">${label==='올해 목표'?'예: 젓가락질 교정 · 올해 안에 이루고 싶은 변화':'예: 스페인 여행 · 언젠가 꼭 해보고 싶은 경험'}</p>${btn('＋ '+label,'new-goal',list,'primary')}${data.tasks.filter(t=>t.listName===list).map(t=>`<div class="goal-item">${taskRow(t,false)}${!t.done?btn('작은 실천 계획하기','goal-step',t.id,'small-button'):''}</div>`).join('')||empty('첫 목표를 적어보세요.')}<p class="hint">완료 체크로 달성한 목표도 보관돼요.</p>`)).join('')}</div>${card('이전 연도 목표',data.tasks.filter(t=>/^올해 목표 /.test(t.listName)&&t.listName!=='올해 목표 '+year).map(t=>taskRow(t,false)).join('')||empty('이전 목표가 없어요.'))}`}

function routinesView(){const templates=data.routineTemplates;return `<div class="intro"><div><h2>루틴은 매일 새로 적지 않아요.</h2><p>반복할 요일·시간·단계를 한 번 정해두면 오늘과 주간 계획에 자동으로 나타나요.<br>실행한 날의 단계와 완료 상태는 날짜별로 보관해요.</p></div>${btn('＋ 루틴 만들기','new-routine','','primary')}</div><div class="routine-library">${templates.map(t=>{const v=versionAt(t,date)||t.versions.slice().sort((a,b)=>a.effectiveFrom.localeCompare(b.effectiveFrom))[0],next=t.versions.filter(v=>v.effectiveFrom>date).sort((a,b)=>a.effectiveFrom.localeCompare(b.effectiveFrom))[0];return card(esc(v.title),`<div class="row"><span class="badge">${v.archived?'반복 중단':v.days.length===7?'매일':v.days.map(i=>weekdays[i]).join(' · ')}</span><span>${v.time||'시간 미정'} · ${v.steps.reduce((n,s)=>n+s.minutes,0)}분</span></div><ol class="template-steps">${v.steps.map(s=>`<li>${esc(s.title)}${s.minutes?` <small>${s.minutes}분</small>`:''}</li>`).join('')}</ol><p class="hint">${v.effectiveFrom==='1900-01-01'?'기존 루틴에서 가져옴':v.effectiveFrom+'부터 적용'}${next?` · ${next.effectiveFrom} 변경 예약됨`:''}</p><div class="row-actions">${btn('반복 설정 수정','edit-routine',t.id)}${btn(v.archived?'다시 반복하기':'반복 중단',v.archived?'resume-routine':'archive-routine',t.id)}</div>`)}).join('')||card('반복할 생활을 정해봐요',empty('예: 아침 준비 — 물 한 잔 → 이부자리 정리 → 씻기. 원하는 단계만 넣을 수 있어요.'))}</div>`}
function historyView(){
 const dates=recordedDates(data).slice().reverse(),past=new Date(date+'T12:00:00');past.setDate(past.getDate()-6);const from=todayKey(past),range=recordedDates(data).filter(k=>k>=from&&k<=date&&(recordsForDate(data,k).length||data.diary[k]?.note||data.diary[k]?.entry||data.diary[k]?.photos?.length||Object.values(data.life[k]||{}).some(v=>v!==''&&v!=null)||Object.keys(data.routineRuns[k]||{}).length||data.tasks.some(t=>t.completedOn===k&&t.done))),activity=data.logs.filter(l=>l.date>=from&&l.date<=date&&!l.sourceId),exercise=activity.filter(l=>l.kind==='운동').length+data.exercises.filter(e=>e.date>=from&&e.date<=date).length;
 const curr=data.life[date]||{},prev=recordedDates(data).filter(k=>k<date&&Object.values(data.life[k]||{}).some(v=>v!=='')).pop(),prior=data.life[prev]||{};
 const deltas=['weight','energy','sleep'].filter(k=>curr[k]!==undefined&&curr[k]!==''&&prior[k]!==undefined&&prior[k]!=='').map(k=>`<span>${lifeLabels[k]}: ${esc(lifeScaleText(k,prior[k]))} → ${esc(lifeScaleText(k,curr[k]))}</span>`).join('');
 const diaryMatches=['전체','일기'].includes(filter)?searchDiaries(data.diary,{query,date}):[];
 const recordPool=query?recordedDates(data).flatMap(k=>recordsForDate(data,k)):recordsForDate(data,date);const records=recordPool.filter(l=>(filter==='전체'||l.kind===filter||(filter==='할 일'&&recordKindLabel(l.kind)==='할 일'))&&(!query||l.text.toLowerCase().includes(query.toLowerCase())));
 return `<div class="overview"><div><strong>${range.length}</strong><span>최근 7일 기록한 날</span></div><div><strong>${exercise}</strong><span>운동 기록 건수</span></div><div><strong>${activity.filter(l=>l.kind==='식사').length}</strong><span>식사 기록 건수</span></div></div><p class="hint">${from} ~ ${date} · 기록 건수이며 실제 운동 일수나 성과를 뜻하지 않아요.</p>${deltas?`<div class="comparison"><b>${prev}와 기록 비교</b>${deltas}<small>좋아짐·나빠짐은 수치만으로 판단하지 않아요.</small></div>`:''}<div class="history-grid">${card('날짜별 돌아보기',`${monthCalendar()}<div class="date-list">${dates.slice(0,historyDateLimit).map(k=>`<button class="${k===date?'selected':''}" data-act="history-date" data-id="${k}">${k}<small>활동 ${recordsForDate(data,k).length} · 일기 ${data.diary[k]?.entry||data.diary[k]?.note||data.diary[k]?.photos?.length?'있음':'없음'}</small></button>`).join('')||empty('기록이 쌓이면 여기에 날짜가 나타나요.')}${dates.length>historyDateLimit?btn('이전 날짜 더 보기 · '+(dates.length-historyDateLimit)+'일','history-dates-more'):''}</div>`)}<div class="stack">${card('활동·일기 찾기',`<form data-form="search" class="inline-form"><select name="kind" aria-label="기록 분류 필터">${['전체','식사','운동','일상','휴식','감정','공부','업무','루틴','일정','할 일','일기'].map(k=>`<option ${filter===k?'selected':''}>${k}</option>`).join('')}</select><input name="query" value="${esc(query)}" placeholder="기록 검색" aria-label="기록 검색"><button>찾기</button></form><p class="hint">${query?'검색어가 있는 전체 날짜를 찾아봤어요.':'선택한 날짜의 활동이에요. 검색어를 입력하면 전체 날짜에서 찾아요.'}</p>${filter==='일기'?'<p class="hint">일기는 아래 검색 결과에서 확인해요.</p>':(records.length?recordRows(records.slice(0,historyRecordLimit)):empty(query?'조건에 맞는 활동 기록이 없어요.':'아직 실제 활동 기록이 없어요.'))}${records.length>historyRecordLimit?btn('활동 기록 더 보기 · '+(records.length-historyRecordLimit)+'건','history-more'):''}`)}${(query&&filter==='전체'||filter==='일기')?card('일기 검색 결과',`<p class="hint">${query?'전체 날짜 검색':'선택한 날짜'} · ${diaryMatches.length}건</p>${diaryMatches.slice(0,diarySearchLimit).map(d=>`<article class="study-session"><small>${esc(d.date)}${d.photos?.length?' · 사진 '+d.photos.length+'장':''}</small><p>${esc(diaryExcerpt(d,query))}</p>${btn('이 날짜 일기 열기','open-diary-date',d.date,'small-button')}</article>`).join('')||empty('조건에 맞는 일기가 없어요.')}${diaryMatches.length>diarySearchLimit?btn('일기 더 보기 · '+(diaryMatches.length-diarySearchLimit)+'건','diary-search-more'):''}`):''}${card('이 날짜의 계획·실행',`<p>일정 ${data.events.filter(e=>e.date===date).length}개 · 루틴 ${routinesForDate(data,date).length}개</p>${btn('하루 전체 보기','view-day')}`)}</div></div>`;
}
function monthCalendar(){
 const selected=new Date(date+'T12:00:00'),y=selected.getFullYear(),m=selected.getMonth(),first=new Date(y,m,1,12),days=new Date(y,m+1,0).getDate(),dates=new Set(recordedDates(data));
 return `<div class="month-picker"><div class="row">${btn('‹','month-prev','','small-button','aria-label="이전 달"')}<b>${y}.${m+1}</b>${btn('›','month-next','','small-button','aria-label="다음 달"')}</div><div class="month-grid">${weekdays.map(w=>`<small>${w}</small>`).join('')}${Array.from({length:first.getDay()},()=>'<span></span>').join('')}${Array.from({length:days},(_,i)=>{const k=`${y}-${String(m+1).padStart(2,'0')}-${String(i+1).padStart(2,'0')}`;return `<button type="button" title="${k}${dates.has(k)?' · 저장된 계획·기록 있음':''}" class="${k===date?'selected':''} ${dates.has(k)?'has-record':''}" data-act="history-date" data-id="${k}">${i+1}</button>`}).join('')}</div><p class="hint">점이 있는 날은 계획이나 기록이 있어요.</p></div>`;
}
function dayCloseView(){const s=dayCloseSummary(data,date);return card('하루 마감',`<div class="close-stats"><span>식사 <b>${s.meals}건</b></span><span>운동 <b>${s.workouts}회</b></span><span>지출 <b>${s.expense.toLocaleString('ko-KR')}원</b></span><span>사진 <b>${s.photos}장</b></span><span>활동별 누적 <b>${durationLabel(s.time.sumMinutes)}</b></span><span>실제 경과 <b>${durationLabel(s.time.elapsedMinutes)}</b></span></div><div class="progress-row"><span>일정 완료</span><b>${s.events.total?s.events.done+'/'+s.events.total:'일정 없음'}</b></div><div class="progress-row"><span>루틴 완료</span><b>${s.routines.total?s.routines.done+'/'+s.routines.total:'루틴 없음'}</b></div>${s.exercises?`<p class="hint">운동 ${s.exercises}종목 · 근력 ${s.sets}세트 · 유산소 ${s.cardioMinutes}분</p>`:''}${Object.keys(s.life).length?`<div class="close-life">${Object.entries(s.life).map(([key,value])=>`<span>${lifeLabels[key]} <b>${esc(lifeScaleText(key,value))}</b></span>`).join('')}</div>`:''}${s.ongoing.length?`<div class="close-check"><b>진행 중인 활동</b>${s.ongoing.map(l=>`<div><span>${esc(l.text||l.kind)}</span>${btn('끝내기','finish-activity',l.id,'small-button')}</div>`).join('')}</div>`:''}${s.untimed?`<p class="hint">시간 미기록 활동 ${s.untimed}건 · 필요하면 원문에서 수정할 수 있어요.</p>`:''}<p class="hint">직접 남긴 기록만 모았어요. 빈 항목을 채워야 마감할 필요는 없어요.</p>${btn(s.closed?'✓ 마감됨 · 표시 취소':'하루 마감 표시','close-day','','primary',`data-closed="${s.closed?'1':'0'}" data-existed="${data.diary[date]?'1':'0'}"`)}`)}
function diaryView(){const d=data.diary[date]||{},records=recordsForDate(data,date),linkedTask=data.tasks.find(t=>t.origin==='day-close:'+date);return `<div class="flow-columns"><div class="stack">${card('일기',`<form data-form="diary" id="diary-form"><fieldset><legend>오늘의 기분</legend><div class="moods">${[['great','😊','좋았어'],['okay','😌','평온해'],['tired','😮‍💨','지쳤어'],['hard','🌧','힘들었어']].map(([v,emoji,text])=>`<label><input type="radio" name="mood" value="${v}" aria-label="${text}" ${d.mood===v?'checked':''}><span><i aria-hidden="true">${emoji}</i><b>${text}</b></span></label>`).join('')}</div></fieldset><label>오늘의 한 줄<textarea name="note" rows="2" placeholder="기억하고 싶은 일">${esc(d.note||'')}</textarea></label><div class="row-actions">${btn('기록으로 일기 초안 만들기','local-draft','','primary')}${aiReady?btn('AI로 일기 초안 만들기','ai-draft','','ai-btn'):''}</div><label>나의 일기<textarea name="entry" rows="8" placeholder="직접 쓰거나 기록으로 만든 초안을 다듬어요.">${esc(d.entry||'')}</textarea></label>${photoField('diary',d.photos||[])}<label>내일 기억할 일<textarea name="tomorrow" rows="2" maxlength="200" placeholder="내일의 나에게 한 가지">${esc(d.tomorrow||'')}</textarea></label><div class="row-actions">${linkedTask?`${btn(linkedTask.done?'✓ 완료한 할 일 보기':'연결된 할 일 보기','edit-task',linkedTask.id,'small-button')}${!linkedTask.done?btn('내일 메모로 제목 갱신','tomorrow-update','','small-button'):''}`:btn('내일 할 일에 추가','tomorrow-reminder','','small-button')}</div><p id="diary-status" class="hint" role="status">입력하면 자동 저장돼요.</p><details class="diary-more"><summary>일기 관리</summary>${btn('일기 지우기','clear-diary','','',`${data.diary[date]?originalAttribute(esc,data.diary[date]):''} data-existed="${data.diary[date]?'1':'0'}"`)}</details><div id="ai-result"></div></form>`)}</div><div class="stack">${dayCloseView()}${card('활동 원문',`<details><summary>${records.length}건 펼쳐보기</summary>${recordRows(records)}</details>`)}</div></div>`}


function bodyPanel(){const values=data.life[date]||{},history=bodyHistory(data.life,date);return card('몸의 변화 · 인바디',`<p class="hint">측정한 날에만 남겨요. 결과지에서 값을 읽거나 직접 입력할 수 있어요.</p>${bodyCharts(data.life,date<todayKey()?date:todayKey())}<form data-form="body" id="body-form" data-date="${date}" data-existed="${data.life[date]?'1':''}" data-original="${esc(JSON.stringify(Object.fromEntries(bodyFields.map(key=>[key,values[key]??'']))))}"><div class="body-metrics">${bodyFields.map(key=>field(key,bodyNames[key],values[key]??'','number',`min="0" step="any" ${key==='fatPercent'?'max="100"':''}`)).join('')}</div>${photoField('body',values.bodyPhotos||[],'body')}<div class="row-actions"><button class="primary">측정값 저장</button>${btn('CSV 가져오기','body-import')}${btn('CSV 양식 받기','body-template')}</div><p class="hint" id="body-status" role="status"></p></form><details class="body-history" ${history.length?'open':''}><summary>측정 이력 · ${history.length}일</summary><p class="hint">선택한 날짜까지의 기록 · 아래 변화는 직전 측정값 대비이며 좋고 나쁨을 뜻하지 않아요.</p><div class="table-scroll"><table class="feature-table"><thead><tr><th>측정일</th>${bodyFields.map(key=>`<th>${bodyNames[key]}</th>`).join('')}</tr></thead><tbody>${history.slice(0,30).map((row,i)=>`<tr><th>${btn(row.date,'body-date',row.date,'small-button')}</th>${bodyFields.map(key=>{const value=row[key],previous=history.slice(i+1).find(r=>r[key]!==''&&r[key]!=null)?.[key],delta=value!==''&&previous!=null?Math.round((Number(value)-Number(previous))*100)/100:null;return `<td>${esc(value)||'—'}${delta!==null?`<small class="body-delta">${delta>0?'+':''}${delta}${key==='fatPercent'?'%p':''}</small>`:''}</td>`}).join('')}</tr>`).join('')||'<tr><td colspan="5">측정값을 남기면 변화가 여기에 보여요.</td></tr>'}</tbody></table></div></details>`)}
async function bodyImportEditor(){bodyPreviewText='';await openEditor('인바디 CSV 가져오기',`<form data-form="body-import"><p class="hint">인바디 앱에서 내보낸 CSV도 그대로 선택할 수 있어요. 체중·골격근량·체지방량·체지방률을 가져오며 다른 열은 적용하지 않아요. 빈 칸은 기존 값을 지우지 않아요. 하루 한 번의 측정값을 보관해요.</p><label class="photo-picker">CSV 파일 선택<input type="file" id="body-csv-file" accept=".csv,.tsv,text/csv,text/tab-separated-values"></label><label>CSV 내용<textarea name="csv" id="body-csv" rows="7" maxlength="500000" placeholder="날짜,체중,골격근량,체지방량,체지방률"></textarea></label><label class="body-overwrite"><input type="checkbox" name="overwrite">기존 측정값도 가져온 값으로 바꾸기</label><p class="hint">기본은 비어 있는 항목만 채워요. 사진과 다른 생활 기록은 유지돼요.</p>${btn('가져올 내용 확인','body-preview')}<div id="body-import-preview"></div><p class="error" id="form-error" role="alert"></p><button class="primary">확인한 측정값 가져오기</button></form>`)}
function bodyImportPreview(){const rows=parseBodyCSV($('#body-csv').value);$('#body-import-preview').innerHTML=`<p>${rows.length}일의 측정값 · ${rows[0].date} ~ ${rows.at(-1).date}</p><div class="table-scroll"><table class="feature-table"><thead><tr><th>날짜</th>${bodyFields.map(k=>`<th>${bodyNames[k]}</th>`).join('')}</tr></thead><tbody>${rows.slice(0,20).map(row=>`<tr><td>${row.date}</td>${bodyFields.map(k=>`<td>${esc(row[k]??'—')}</td>`).join('')}</tr>`).join('')}</tbody></table></div><p class="hint">기존 값 ${rows.reduce((n,row)=>n+bodyFields.filter(k=>row[k]!==undefined&&data.life[row.date]?.[k]!==undefined&&data.life[row.date]?.[k]!=='').length,0)}개와 겹쳐요. ${rows.length>20?'처음 20일을 미리 보여줘요.':''}</p>`;$('#form-error').textContent='';bodyPreviewText=$('#body-csv').value;return rows;}
function tossPanel(){return renderTossDaily({authenticated:!!account?.userId(),eligible:tossEligible,portfolio:tossPortfolio,history:tossHistory,error:tossError,date},{card,empty,esc,netChartPoints})}
async function refreshToss(){if(tossBusy||!account?.userId())return;const requestKey=key,before=JSON.stringify([tossPortfolio,tossEligible,tossHistory,tossError]);tossBusy=true;tossCacheAt=Date.now();tossCheckedKey=requestKey;try{const result=cachedPortfolio(await account.tossSnapshot());if(key===requestKey){tossPortfolio=result.portfolio;tossEligible=result.eligible;tossHistory=result.history;tossError=result.lastError||''}}catch(error){if(key===requestKey)tossError=error.message}finally{tossBusy=false;if(view==='assets'&&key===requestKey&&before!==JSON.stringify([tossPortfolio,tossEligible,tossHistory,tossError]))await repaintWhenIdle()}}
function assetsView(){const s=assetSummary(data.logs,date),history=assetTimeline(data.logs,date).slice(-30),won=n=>n.toLocaleString('ko-KR')+'원';return `<div class="feature-toolbar"><p class="hint">${date}까지 입력한 최신 잔액 · 원화 기준</p><div class="row-actions">${btn('코인 시세 갱신','refresh-quotes')}${btn('＋ 주식·코인','new-holding')}${btn('＋ 자산·부채 추가','new-asset','','primary')}</div></div><div class="asset-totals"><div><small>총자산</small><strong>${won(s.assets)}</strong></div><div><small>부채</small><strong>${won(s.debt)}</strong></div><div><small>순자산</small><strong>${won(s.net)}</strong></div></div><div class="asset-grid">${s.accounts.map(row=>`<article class="card asset-card"><small>${assetTypes[row.asset.category]}</small><h2>${esc(row.asset.name)}</h2><strong>${won(row.asset.balance)}</strong><p class="hint">최근 기록 ${row.date}</p>${row.asset.holding?`<p>${holdingMarkets[row.asset.holding.market]} · ${esc(row.asset.holding.symbol)} · ${row.asset.holding.quantity}${row.asset.holding.market==='COIN'?'개':'주'}</p><p data-coin-quote="${esc(row.asset.holding.market==='COIN'?row.asset.holding.symbol:'')}" data-quantity="${row.asset.holding.quantity}"></p>${btn('시세·차트','market-chart',row.asset.accountId,'small-button')}`:''}<div class="row-actions">${btn('잔액 갱신','update-asset',row.asset.accountId,'small-button')}${btn('자산 삭제','delete-account-asset',row.asset.accountId,'small-button danger',originalAttribute(esc,data.logs.filter(l=>l.asset?.accountId===row.asset.accountId)))}</div></article>`).join('')||empty('통장·현금·투자 평가액·대출 잔액을 추가해보세요.')}</div>${history.length?card('순자산 변화',`<svg class="net-chart" viewBox="0 0 600 180" role="img" aria-label="직접 기록한 순자산 변화"><polyline fill="none" stroke="currentColor" stroke-width="3" points="${netChartPoints(history)}"/>${history.length===1?'<circle cx="20" cy="150" r="4" fill="currentColor"/>':''}</svg><div class="asset-history">${history.map((row,i)=>`<div><small>${row.date}</small><strong>${won(row.net)}</strong>${i?`<span>${row.net-history[i-1].net>0?'+':''}${won(row.net-history[i-1].net)}</span>`:''}</div>`).join('')}</div>`):''}${tossPanel()}${card('잔액 기록',`<details><summary>${s.snapshots.length}건 펼쳐보기</summary>${s.snapshots.slice(0,30).map(row=>`<div class="asset-snapshot"><div><small>${row.date} · ${assetTypes[row.asset.category]}</small><p>${esc(row.asset.name)} · ${won(row.asset.balance)}</p></div><div class="row-actions">${btn('수정','edit-asset',row.id,'small-button')}${btn('기록 삭제','delete-asset',row.id,'small-button',originalAttribute(esc,row))}</div></div>`).join('')||empty('잔액을 남기면 날짜별로 보관돼요.')}</details>`)}<p class="hint">총자산·순자산은 저장한 원화 평가액 기준이에요. 코인 현재 평가액은 별도로 30초마다 조회해요. 미국 주식 차트는 앱 안에서, 한국 주식 차트는 TradingView 사이트에서 확인해요. 주식 시세는 지연될 수 있어요. 시세가 저장한 잔액을 자동으로 덮어쓰지 않아요.</p>`}
async function assetEditor(accountId='',snapshotId='',newHolding=false){const snapshot=snapshotId?data.logs.find(l=>l.id===snapshotId&&l.asset):assetSummary(data.logs,date).accounts.find(l=>l.asset.accountId===accountId),a=snapshot?.asset||{name:'',category:newHolding?'investment':'cash',balance:'',...(newHolding?{holding:{market:'KR',symbol:'',quantity:''}}:{})};await openEditor(newHolding?'주식·코인 추가':snapshotId?'잔액 기록 수정':accountId?'잔액 갱신':'자산·부채 추가',`<form data-form="asset" data-account-id="${esc(accountId||a.accountId||uid())}" ${snapshot?.id?`data-original="${esc(JSON.stringify(snapshot))}"`:''}>${field('date','기준 날짜',snapshotId?snapshot.date:(date>todayKey()?todayKey():date),'date',snapshotId?'required readonly':'required')}${field('name','이름',a.name,'text','required maxlength="100" placeholder="예: 생활비 통장, 비상금, 주식 계좌"')}<fieldset class="capture-mode-switch asset-type"><legend>구분</legend>${Object.entries(assetTypes).map(([value,label])=>`<label><input type="radio" name="category" value="${value}" ${a.category===value?'checked':''}><span>${label}</span></label>`).join('')}</fieldset>${holdingFields(a.holding)}${field('balance',a.holding?'저장할 평가액 (원)':'잔액 (원)',a.balance,'number','required min="0" max="100000000000000" step="1"')}<p class="hint">부채도 양수로 입력해요. 같은 자산의 같은 날짜는 갱신하고, 다른 날짜의 기록은 보존해요.</p><p class="error" id="form-error" role="alert"></p><button class="primary">잔액 저장</button>${snapshotId?btn('이 날짜 기록 삭제','delete-asset',snapshotId,'danger',originalAttribute(esc,snapshot)):''}</form>`)}
function holdingFields(h){return `<details ${h?'open':''}><summary>주식·코인 보유 정보</summary><label>시장<select name="holdingMarket"><option value="">일반 자산</option>${Object.entries(holdingMarkets).map(([k,v])=>`<option value="${k}" ${h?.market===k?'selected':''}>${v}</option>`).join('')}</select></label>${field('holdingSymbol','종목 코드',h?.symbol||'','text','maxlength="40" placeholder="005930 / NASDAQ:AAPL / BTC"')}${field('holdingQuantity','보유 수량',h?.quantity??'','number','min="0" max="1000000000000" step="any"')}<p class="hint">미국 주식은 거래소:티커, 한국 주식은 6자리 코드, 코인은 BTC처럼 입력해요. 보유 수량은 차트 제공자에게 보내지 않아요.</p></details>`}
async function refreshQuotes(){if(quoteBusy)return;const symbols=assetSummary(data.logs,todayKey()).accounts.filter(r=>r.asset.holding?.market==='COIN').map(r=>r.asset.holding.symbol);if(!symbols.length)return;quoteBusy=true;try{quoteRows=await coinQuotes(symbols,{signal:AbortSignal.timeout(12000)});quoteError='';quoteLast=Date.now()}catch(error){quoteError='현재 시세 조회 실패 · 마지막 조회값은 최신 시세가 아닐 수 있어요.'}finally{quoteBusy=false;paintQuotes()}}
function paintQuotes(){document.querySelectorAll('[data-coin-quote]').forEach(el=>{const q=quoteRows.find(q=>q.symbol===el.dataset.coinQuote.replace(/^KRW-/,''));el.textContent=el.dataset.coinQuote?(q?`현재가 ${q.price.toLocaleString('ko-KR')}원 · 현재 평가 ${(q.price*Number(el.dataset.quantity)).toLocaleString('ko-KR',{maximumFractionDigits:0})}원 · ${new Date(q.at).toLocaleTimeString('ko-KR')}${quoteError?' · 갱신 실패':''}`:quoteError||'시세 조회 중…'):''})}
async function marketChart(id){const a=assetSummary(data.logs,date).accounts.find(r=>r.asset.accountId===id)?.asset;if(!a?.holding)return;const symbol=holdingSymbol(a.holding);await openEditor(a.name+' · 시세·차트',`<p class="hint">${esc(symbol)} · 외부 시세 · 실시간 여부와 지연 표시는 차트에서 확인해요.</p><div id="market-chart" class="market-chart tradingview-widget-container"></div><p><a href="https://www.tradingview.com/chart/?symbol=${encodeURIComponent(symbol)}" target="_blank" rel="noopener noreferrer">${esc(a.name)} chart by TradingView ↗</a></p><p class="hint">시세가 안 나오면 차트의 종목 검색에서 거래소와 코드를 확인해주세요.</p>`);if(a.holding.market==='KR')$('#market-chart').innerHTML='<div class="market-unavailable"><h3>한국 주식 차트는 제공자 사이트에서 확인해요.</h3><p>현재 제공자가 국내 종목의 외부 앱 표시를 제한하고 있어요. 아래 차트 링크로 열어주세요.</p></div>';else mountMarketChart($('#market-chart'),symbol,theme)}
let moneyScopeFilter='all',moneyEditorBaseline=null;
function moneyScopeFields(m={}){return `<label>사용 범위<select name="scope">${Object.entries(moneyScopes).map(([k,v])=>`<option value="${k}" ${moneyScope(m)===k?'selected':''}>${v}</option>`).join('')}</select></label>${field('payer','실제 부담자 (선택)',m.payer||'','text','maxlength="80" placeholder="본인, 아빠, 공동 등"')}<p class="hint">카드 명의와 실제 부담자는 다를 수 있어요. 구매는 지출로 한 번만 기록하고, 가족이 카드값을 대신 낸 돈은 ‘이체·정산’으로 남기면 수입·지출에서 제외돼요.</p>`}
function moneyView(){const month=date.slice(0,7),logs=data.logs.filter(l=>moneyScopeFilter==='all'||l.money&&moneyScope(l.money)===moneyScopeFilter),s=monthMoney(logs,month),won=n=>n.toLocaleString('ko-KR')+'원';return `<div class="feature-toolbar money-toolbar"><label>조회 월<input type="month" id="money-month" value="${month}" aria-label="가계부 조회 월"></label><label>사용 범위<select id="money-scope-filter">${Object.entries({all:'전체',...moneyScopes}).map(([k,v])=>`<option value="${k}" ${moneyScopeFilter===k?'selected':''}>${v}</option>`).join('')}</select></label><div class="row-actions money-toolbar-primary">${btn('기록 진단','money-diagnose','','small-button')}${btn('월 CSV 내보내기','money-export','','small-button')}</div><details class="money-tool-fold"><summary>가져오기·연결</summary><div class="row-actions">${btn('은행·카드 CSV 미리보기','bank-csv-preview','','small-button')}${btn('쇼핑 기록 분류','shopping-categories','','small-button')}${btn('상품 정보 가져오기','purchase-import','','small-button')}${btn('쇼핑몰 파일 연결','shopping-connect','','small-button')}${btn('주문 1건 붙여넣기','shopping-import','','small-button')}${btn('CSV 가져오기','money-import','','small-button')}</div></details></div><div class="overview review-overview"><div><strong>${won(s.totals.expense)}</strong><span>지출</span></div><div><strong>${won(s.totals.income)}</strong><span>수입</span></div><div><strong>${won(s.totals.income-s.totals.expense)}</strong><span>수입 − 지출</span></div><div><strong>${won(s.totals.transfer)}</strong><span>이체·정산 · 지출 합계 제외</span></div></div>${card('이번 달 지출 흐름',expenseChart(logs,month,todayKey()))}${purchasePanel(logs,esc,purchaseChartFamily)}${card('빠르게 남기기',`<form data-form="money-quick"><label>상호명 · 금액 · 결제수단<input name="quick" required maxlength="400" placeholder="스타벅스 5800 카드"></label><details><summary>개인·가족 공용 / 실제 부담자</summary>${moneyScopeFields({scope:moneyScopeFilter==='all'?'unassigned':moneyScopeFilter})}</details><div class="row-actions"><button class="primary">지출 기록</button>${btn('영수증 사진 / 자세히 입력','new-money')}</div><p class="hint">선택한 날짜 ${date}에 원화로 기록해요. 분류는 같은 상호의 이전 지출에서 가져오며, 처음이면 미분류예요. 기록을 눌러 수정할 수 있어요.</p></form>`)}<div class="compare-grid">${card('분류별 지출',`<p class="hint">상품별 금액과 분류를 우선 반영해요. 상품별 가격이 없는 부분은 주문 분류로 합산하고, 여러 종류를 함께 산 주문은 복합 구매로 표시해요.</p>${expenseCategoryChart(s.categories)}`)}${card('이번 달 거래',s.rows.map(l=>`<article class="money-row"><div><small>${l.date}${l.time?' '+esc(l.time):''} · ${moneyTypes[l.money.type]}${l.kind==='식사'?' · 식사와 연결':data.logs.some(meal=>meal.kind==='식사'&&meal.expenseId===l.id)?' · 식사 기록과 연결':''}</small><strong>${esc(l.money.merchant)}</strong><span>${won(l.money.amount)}</span><small>${esc(moneyScopes[moneyScope(l.money)])}${l.money.payer?' · 부담 '+esc(l.money.payer):''} · ${esc(moneyCategory(l.money))}${l.money.payment?' · '+esc(l.money.payment):''}</small>${l.money.splits?`<small>${l.money.splits.map(p=>esc(p.method)+' '+p.amount.toLocaleString('ko-KR')+'원').join(' + ')}</small>`:''}${l.money.order?`<small>${esc(l.money.order.platform)} · ${esc(shoppingOrderLabel(l.money.order))}${l.money.order.id?' · 주문 '+esc(l.money.order.id):''}</small>${l.money.order.aliases?.length?`<small>연결 주문 · ${l.money.order.aliases.map(a=>esc(a.platform)+' '+esc(a.id)).join(' · ')}</small>`:''}`:''}${photoGallery(l.photos)}</div><div class="row-actions">${l.money.order?btn('상품 정보 정리','purchase-review',l.id,'small-button'):''}${btn('수정','edit-money',l.id,'small-button')}${l.kind==='식사'?btn('지출 연결 해제','unlink-meal-money',l.id,'small-button'):btn('삭제','delete-log',l.id,'small-button',originalAttribute(esc,l))}</div></article>`).join('')||empty('거래를 남기면 여기에 모여요.'))}</div><p class="hint">사용 범위 필터는 합계·차트·거래·월 CSV에 적용돼요. 기존 거래는 미지정으로 유지해요. 은행·카드 자동 연동 없이 등록한 거래만 합산해요. 생활 상태의 지출 메모와는 별도이며 중복 합산하지 않아요.</p>`}
async function moneyImportEditor(){moneyPreviewText='';await openEditor('가계부 CSV 가져오기',`<form data-form="money-import"><p class="hint">날짜(또는 결제일)·상호명·금액은 필수예요. 유형·카테고리·결제수단·통화는 선택이에요. 유형이 없으면 지출, 통화가 없으면 KRW로 가져와요.</p><label class="photo-picker">CSV 파일 선택<input type="file" id="money-csv-file" accept=".csv,.tsv,text/csv,text/tab-separated-values"></label><label>CSV 내용<textarea name="csv" id="money-csv" rows="7" maxlength="500000" placeholder="날짜,유형,상호명,금액,카테고리,결제수단"></textarea></label><label class="body-overwrite"><input type="checkbox" name="keepDuplicates">완전히 같은 거래도 별도로 추가</label><p class="hint">주문번호가 있으면 쇼핑몰·주문번호로 중복을 확인해요. 번호가 없으면 날짜·유형·상호·금액·분류·결제수단으로 비교해요. 실제로 같은 결제가 여러 번 있었다면 위 항목을 선택해주세요.</p>${btn('가져올 내용 확인','money-preview')}<div id="money-import-preview"></div><p class="error" id="form-error" role="alert"></p><button class="primary">확인한 거래 가져오기</button></form>`)}
function moneyImportPreview(){const parsed=parseMoneyCSV($('#money-csv').value,todayKey()),plan=planMoneyImport(data.logs,parsed.rows,!!document.querySelector('[name=keepDuplicates]:checked'));$('#money-import-preview').innerHTML=`<p>추가 ${plan.accepted.length}건 · 중복 건너뛰기 ${plan.skipped}건</p>${parsed.ignored.length?`<p class="hint">가져오지 않는 열: ${esc(parsed.ignored.join(', '))}</p>`:''}<div class="table-scroll"><table class="feature-table"><thead><tr><th>날짜</th><th>유형</th><th>상호명</th><th>금액</th><th>분류 / 결제수단</th><th>쇼핑몰 / 주문번호</th><th>사용 범위 / 부담자</th></tr></thead><tbody>${plan.accepted.slice(0,20).map(row=>`<tr><td>${row.date}</td><td>${moneyTypes[row.money.type]}</td><td>${esc(row.money.merchant)}</td><td>${row.money.amount.toLocaleString('ko-KR')}원</td><td>${esc(row.money.category||'미분류')} / ${esc(row.money.payment||'—')}</td><td>${esc(row.money.order?.platform||'—')} / ${esc(row.money.order?.id||'—')}</td><td>${esc(moneyScopes[moneyScope(row.money)])} / ${esc(row.money.payer||'미지정')}</td></tr>`).join('')}</tbody></table></div><p class="hint">추가할 거래 중 처음 20건을 보여줘요. 기존 거래는 수정하지 않아요.</p>`;$('#form-error').textContent='';moneyPreviewText=$('#money-csv').value;return parsed.rows;}
async function moneyDiagnoseEditor(){const report=diagnoseMoneyLogs(data.logs);await openEditor('가계부 기록 진단',`<div class="hint"><p>기존 기록을 읽기만 해요. 자동으로 고치거나 삭제하지 않아요.</p></div>${moneyDiagnoseReportHtml(report,{esc})}<div class="row-actions">${btn('닫기','close-editor','','small-button')}</div>`)}
async function bankCsvPreviewEditor(){await openEditor('은행·카드 CSV 미리보기',`<form data-form="bank-csv-preview"><p class="hint">거래일·금액·가맹점만 미리 보여요. 가계부·동기화 저장소에 쓰지 않아요. 개발·확인에는 합성 CSV를 써 주세요.</p><label class="photo-picker">CSV 파일 선택<input type="file" id="bank-csv-file" accept=".csv,.tsv,text/csv,text/tab-separated-values"></label><label>CSV 내용<textarea name="csv" id="bank-csv" rows="7" maxlength="500000" placeholder="이용일,가맹점,이용금액,구분"></textarea></label>${btn('미리보기 확인','bank-csv-show')}<div id="bank-csv-preview"></div><p class="error" id="form-error" role="alert"></p><div class="row-actions">${btn('닫기','close-editor','','small-button')}</div></form>`)}
function bankCsvShowPreview(){const raw=$('#bank-csv').value;const {text}=decodeCsvText(raw);const preview=previewBankCsv(text,{today:todayKey()});const candidates=bankCsvDuplicateCandidates(data.logs,preview.transactions);$('#bank-csv-preview').innerHTML=bankCsvPreviewHtml(preview,candidates,{esc});$('#form-error').textContent='';return preview}
let shoppingLinkBefore=new Map();
async function shoppingImportEditor(){shoppingLinkBefore=new Map();await openEditor('쇼핑 주문 가져오기',`<form data-form="shopping-order"><label>쇼핑몰<select name="platform">${shoppingPlatforms.map(p=>`<option>${p}</option>`).join('')}</select></label><label>주문 내역 붙여넣기<textarea name="raw" rows="7" maxlength="50000" placeholder="한 주문의 주문일·주문번호·상품명·최종 결제금액을 복사해 붙여넣으세요."></textarea></label><p class="hint">계정 자동 연결이 아닌 붙여넣기 방식이에요. 주소·전화번호 등 주문 원문은 저장하지 않고 확인한 거래 정보만 남겨요.</p>${btn('읽은 값 확인','shopping-preview')}<div id="shopping-preview"></div><p id="form-error" class="error" role="alert"></p><button type="submit" class="primary" disabled id="shopping-save">확인한 주문 저장</button></form>`)}
function shoppingImportPreview(){const form=$('#editor [data-form=shopping-order]'),values=Object.fromEntries(new FormData(form)),r=shoppingSuggestion(values.raw,values.platform),cross=crossSourceOrderCandidates(data.logs,{type:'expense',amount:Number(r.amount),order:r.order},r.date);if(r.blocked)throw Error('취소·환불 완료 주문은 새 지출로 추가하지 않아요. 원래 결제 내역을 확인해주세요.');shoppingLinkBefore=new Map(cross.map(l=>[l.id,shoppingLinkSnapshot(l)]));form.dataset.preview=JSON.stringify([values.raw,values.platform]);$('#shopping-preview').innerHTML=`${r.warnings.map(w=>`<p class="hint">${esc(w)}</p>`).join('')}${cross.length?`<p class="hint">같은 날짜·금액의 다른 쇼핑몰 결제 ${cross.length}건이 있어요. 네이버 결제에 이미 포함된 구매라면 새로 추가하지 마세요.</p><label><input type="checkbox" name="distinctPurchase" required>기존 결제와 다른 구매인 것을 확인했어요.</label><label>같은 구매라면 기존 결제에 연결<select name="linkId"><option value="">결제 선택</option>${cross.map(l=>`<option value="${esc(l.id)}">${esc(l.money.order.platform)} · ${esc(l.money.order.id)} · ${esc(l.money.order.item||l.money.merchant)}</option>`).join('')}</select></label>${btn('선택한 결제에 주문번호 연결','shopping-link-existing')}<p class="hint">새 지출을 만들지 않고 주문번호만 연결해요. 기존 금액·메모·상품 정보는 유지해요.</p>`:''}<div class="fields">${field('date','주문일',r.date,'date','required')}${field('time','결제 시간 (선택)',r.time,'time')}${field('amount','최종 결제금액 (원)',r.amount,'number','required min="1" max="1000000000000" step="1"')}</div>${field('merchant','거래처',r.merchant,'text','required maxlength="200"')}${field('orderId','주문번호 (선택)',r.order.id,'text','maxlength="100"')}${field('item','상품명 (선택)',r.order.item,'text','maxlength="300"')}${field('category','분류 (선택)','','text','maxlength="200"')}${field('payment','결제수단 (선택)',r.payment,'text','maxlength="200" list="payment-methods"')}${paymentSplitFields([],esc)}<p class="hint">확인한 날짜·시간·최종 금액을 저장해요. 같은 쇼핑몰의 같은 주문번호는 중복 저장하지 않아요.</p>`;$('#shopping-save').disabled=false;$('#form-error').textContent=''}
async function moneyEditor(id){const linked=data.logs.find(l=>l.id===id);if(id&&!linked){notify('삭제되었거나 찾을 수 없는 거래예요. 목록을 다시 확인해주세요.');return}moneyEditorBaseline=linked?structuredClone(linked):null;if(linked?.kind==='식사'){await logEditor(id);return}const log=data.logs.find(l=>l.id===id),m=log?.money||{type:'expense',merchant:'',amount:'',category:'',payment:'',scope:moneyScopeFilter==='all'?'unassigned':moneyScopeFilter};editorPhotos=structuredClone(log?.photos||[]);editorPhotoToken++;await openEditor(id?'거래 수정':'거래 추가',`<form data-form="money" data-id="${id||''}" ${linked?`data-original="${esc(JSON.stringify(linked))}"`:''}>${photoField('editor',editorPhotos,'receipt')}<p class="hint">영수증을 읽은 뒤 값 확인 화면에서 적용해요. 직접 입력해도 돼요.</p>${field('date','거래일',log?.date||date,'date','required')}${field('time','결제 시간 (선택)',log?.time||'','time')}<fieldset class="capture-mode-switch"><legend>유형</legend>${Object.entries(moneyTypes).map(([key,title])=>`<label><input type="radio" name="type" value="${key}" ${m.type===key?'checked':''}><span>${title}</span></label>`).join('')}</fieldset>${field('merchant','상호명 / 거래 내용',m.merchant,'text','required maxlength="200"')}${field('amount','금액 (원)',m.amount,'number','required min="1" max="1000000000000" step="1"')}<label>분류<input name="category" list="money-categories" value="${esc(m.category)}" maxlength="200" placeholder="미분류"><datalist id="money-categories">${['식비','카페/간식','장보기','교통','생활용품','쇼핑','건강/운동','교육','주거','급여','기타'].map(k=>`<option value="${k}">`).join('')}</datalist></label>${field('payment','결제수단',m.payment,'text','maxlength="200" list="payment-methods" placeholder="결제수단 선택 또는 입력"')}${moneyScopeFields(m)}${paymentSplitFields(m.splits,esc)}${m.order?`<p class="hint">${esc(m.order.platform)} · 주문 ${esc(m.order.id||'번호 없음')}<br>${esc(shoppingOrderLabel(m.order))}</p>`:''}<p class="hint">온누리 충전은 이체, 상품권 사용은 지출로 기록하면 중복 집계를 피할 수 있어요.</p><p class="error" id="form-error" role="alert"></p><button class="primary">거래 저장</button>${id?btn('거래 삭제','delete-log',id,'danger',originalAttribute(esc,linked)):''}</form>`)}
let lifeHealthOpen=false;
function lifeView(){const d=data.life[date]||{},summary=dayCloseSummary(data,date),study=lifeStudyChartData(data,date),minutes=study.days.find(r=>r.label===date)?.value||0;return `<section class="life-intro"><h2>오늘의 상태, 가볍게 체크</h2><p class="hint">필요한 것만 골라 남겨요. 기록하지 않은 항목은 평가하지 않아요.</p></section><section class="card life-activity-summary"><div class="card-body"><h3>활동 기록에서 모았어요</h3><div class="snapshot-counts"><span>공부 · 종료된 구간 ${minutes}분</span><span>운동 ${summary.workouts}회 · 근력 ${summary.sets}세트 · 유산소 ${summary.cardioMinutes}분</span></div><p class="hint">직접 남긴 활동 기준이에요. 진행 중인 공부는 완료 시간에 더하지 않아요.</p><div class="row-actions">${btn('공부 기록 보기','view-study')}<button type="button" data-view="day">활동 기록 보기</button></div></div></section><form data-form="life" id="life-form">${lifeCheckin(d,{esc,field,card,btn})}<div class="save-bar"><span id="life-status" role="status">선택하거나 입력하면 자동 저장돼요.</span></div></form><details id="life-health-details" class="life-extra life-health-more" ${lifeHealthOpen?'open':''}><summary>건강 데이터 · 운동 분석 · 인바디 보기</summary>${healthPanel(data,date,{esc,btn,card,originalAttribute})}${fitnessPanel(data,date,{esc,field,btn,card})}${bodyPanel()}</details>`}
function paintLifeWater(){const form=$('#life-form');if(!form)return;const w=waterProgress(form.querySelector('[name=water]').value,form.querySelector('[name=waterGoal]').value);$('#life-water-value').textContent=w.recorded?w.amount.toLocaleString('ko-KR')+' ml':'아직 기록 없음';$('#life-water-caption').textContent=w.target?'내 목표 '+w.target.toLocaleString('ko-KR')+' ml'+(w.percent!==null?' · '+w.percent+'%':''):'목표 없이 마신 양만 남겨도 돼요.';$('#life-water-progress').hidden=!w.target;$('#life-water-progress').value=w.percent??0;}

function applyCaptureKind(kind,{manual=false,persist=true}={}){if(!kindsIncludes(kind))kind='일상';captureKind=kind;const kindInput=$('#capture-kind');if(kindInput)kindInput.value=kind;const badge=$('#capture-kind-badge');if(badge){badge.textContent=kind;badge.title=manual||drafts[date]?.manualKind?'직접 선택한 분류':'자동 분류 제안'}document.querySelectorAll('[data-act=capture-category]').forEach(btn=>{const on=btn.dataset.id===kind;btn.classList.toggle('selected',on);btn.setAttribute('aria-pressed',String(on))});document.querySelectorAll('[data-kind-panel]').forEach(panel=>{const id=panel.dataset.kindPanel;const show=id==='favorites'?['식사','운동'].includes(kind):id===kind;panel.hidden=!show});const ta=$('#capture-text');if(ta)ta.rows=kind==='운동'?5:2;if(persist){const old=drafts[date]||{};drafts[date]={...old,kind,manualKind:manual?true:!!old.manualKind};if(manual)drafts[date].manualKind=true;scheduleDrafts()}updateCapturePreview();if(kind==='운동')refreshWorkoutSetsHost()}
function kindsIncludes(kind){return ['일상','식사','운동','업무','휴식','감정','공부'].includes(kind)}
function syncCaptureKindFromText(){const draft=drafts[date]||{};if(draft.manualKind)return;const text=$('#capture-text')?.value||'';applyCaptureKind(text.trim()?classifyActivity(text):(draft.kind||captureKind||'일상'),{manual:false,persist:true})}
function syncCaptureEndVisibility(){
 const mode=document.querySelector('[data-form=capture] [name=mode]:checked')?.value||'activity';
 const host=$('#capture-end-fields');
 if(host)host.hidden=mode==='memo';
}
function restoreCapture(){
 const d=drafts[date];if(!d)return;
 $('#capture-text').value=d.text||'';
 document.querySelector('[data-form=capture] [name=mode][value="'+(d.mode||'activity')+'"]').checked=true;
 $('#capture-kind').value=d.kind||captureKind;
 if(d.manual)$('#capture-time').value=d.time;
 const endDate=$('#capture-end-date'),endTime=$('#capture-end-time');
 if(endDate)endDate.value=d.endDate||'';
 if(endTime)endTime.value=d.endTime||'';
 syncCaptureEndVisibility();
 updateCapturePreview();refreshWorkoutSetsHost();
}
function updateCapturePreview(){const el=$('#capture-preview');if(!el)return;const session=workoutSession($('#capture-text').value);el.textContent=$('#capture-kind').value==='운동'&&session.exercises.length?`${new Set(session.exercises.map(r=>r.key)).size}종목 · 근력 ${session.sets}세트 · 유산소 ${session.cardioMinutes}분으로 정리돼요. 인식하지 못한 줄도 메모로 보관해요.`:''}
function rememberCapture(manual=false){
 const old=drafts[date]||{};
 const endDate=$('#capture-end-date')?.value||'';
 const endTime=$('#capture-end-time')?.value||'';
 drafts[date]={...old,mode:document.querySelector('[data-form=capture] [name=mode]:checked')?.value||'activity',text:$('#capture-text').value,kind:$('#capture-kind').value||old.kind||captureKind,time:$('#capture-time').value,endDate,endTime,manual:manual||old.manual,manualKind:!!old.manualKind,workoutPlan:old.workoutPlan||'',workoutSetDone:old.workoutSetDone||{},...Object.fromEntries(['mealAmount','mealMerchant','mealPayment','mealCategory','mealkcal','mealprotein','mealcarbs','mealfat'].map(name=>[name,document.querySelector('[data-form=capture] [name='+name+']')?.value??old[name]??'']))};
 syncCaptureEndVisibility();
 updateCapturePreview();scheduleDrafts();
}
async function openEditor(title,body){$('#editor-title').textContent=title;$('#editor-body').innerHTML=body;$('#editor').showModal();await hydratePhotos($('#editor'));}
$('#editor').addEventListener('close',()=>{pendingCaptureStart=null});
async function eventEditor(id){const e=id?data.events.find(x=>x.id===id):null;if(id&&!e){notify('삭제되었거나 찾을 수 없는 일정이에요. 목록을 다시 확인해주세요.');return}const event=e||{},locked=event.status==='doing'||event.status==='done';await openEditor(id?'일정 수정':'일정 추가',`<form data-form="event" data-id="${id||''}" data-original="${esc(JSON.stringify(e||null))}">${field('title','일정 이름',event.title||'','text','required maxlength="200"')}${field('date','날짜',event.date||date,'date',`required ${locked?'disabled':''}`)}${locked?'<p class="hint">실행한 일정의 날짜는 실행을 초기화한 뒤 변경할 수 있어요.</p>':''}<div class="fields">${field('start','계획 시작',event.start||'09:00','time','required')}${field('end','계획 종료',event.end||'10:00','time','required')}</div><p class="hint">실제 시작·완료 시간은 ‘시작’·‘완료’를 누를 때 따로 기록돼요.</p><p class="error" id="form-error" role="alert"></p><div class="row-actions"><button class="primary">저장</button>${id?btn('일정 삭제','delete-event',id,'danger',originalAttribute(esc,e)):''}</div></form>`)}
async function routineEditor(id){const t=data.routineTemplates.find(t=>t.id===id),v=t?versionAt(t,date)||t.versions.at(-1):null,steps=v?.steps||[{id:uid(),title:'',minutes:0}];await openEditor(id?'루틴 반복 설정 수정':'루틴 추가',`<form data-form="routine" data-id="${id||''}" data-original="${esc(JSON.stringify(t||null))}">${field('title','루틴 이름',v?.title||'','text','required maxlength="100"')}${field('effectiveFrom','이 날짜부터 반복',date<todayKey()?todayKey():date,'date','required')}<fieldset><legend>반복할 요일</legend><div class="weekday-picker">${weekdays.map((w,i)=>`<label><input type="checkbox" name="days" value="${i}" ${!v||v.days.includes(i)?'checked':''}>${w}</label>`).join('')}</div></fieldset>${field('time','시작 시간 (선택)',v?.time||'','time')}<div class="row"><h3>실행할 순서</h3>${btn('＋ 단계 추가','add-step')}</div><div id="routine-step-editor">${steps.map(stepEditor).join('')}</div><p class="hint">변경은 적용일 이후에 반영돼요. 이미 체크하거나 건너뛴 날의 기록은 바뀌지 않아요.</p><p class="error" id="form-error" role="alert"></p><button class="primary">반복 설정 저장</button></form>`)}
function stepEditor(s){return `<div class="step-edit" data-step-id="${s.id}"><input name="stepTitle" aria-label="단계 이름" required maxlength="150" placeholder="예: 물 한 잔 마시기" value="${esc(s.title)}"><input name="stepMinutes" aria-label="예상 소요 분" type="number" min="0" max="1440" step="1" value="${s.minutes}"><small>분</small>${btn('↑','step-up','','small-button')}${btn('↓','step-down','','small-button')}${btn('×','remove-step','','small-button')}</div>`}
async function logEditor(id,legacy=false){const l=legacy?data.exercises.filter(e=>e.id===id).flatMap(e=>recordsForDate(data,e.date)).find(l=>l.id===id&&l.legacy):data.logs.find(l=>l.id===id);if(!l)return;if(l.money&&l.kind!=='식사'){await moneyEditor(id);return}if(l.taxPayment){await taxPaymentFlow.action('taxpay-edit',id);return}if(l.taxDocument){await taxFlow.action('tax-edit',id);return}if(l.incomeDocument){await incomeFlow.action('income-edit',id);return}editorPhotos=structuredClone(l.photos||[]);editorPhotoToken++;await openEditor('활동 기록 수정',`<form data-form="log" data-id="${id}" data-legacy="${legacy}" data-original="${esc(JSON.stringify(legacy?data.exercises.find(e=>e.id===id):l))}" data-original-end-date="${esc(l.endDate||'')}" data-original-end-time="${esc(l.endTime||'')}">${field('date','날짜',l.date,'date','required')}${field('time','시작 시간 (모르면 비워두기)',l.time,'time')}<label class="time-estimate-option"><input type="checkbox" name="timeEstimated" ${l.timeEstimated?'checked':''}>대략적인 시간 (추정)</label>${captureMode(l.memo?'memo':'activity')}${field('endDate','종료 날짜 (자동이면 비우기)',l.endDate||'','date')}${field('endTime','종료 시간 (자동이면 비우기)',l.endTime||'','time')}<p class="hint">현재 구간: ${esc(activityTimeLabel(l,activityIntervals(data).get(l.id)))}<br>종료를 비워두면 진행 중으로 남겨요(독립 활동). 예전 기록은 다음 레거시 시작으로 구간이 이어질 수 있어요. 종료를 직접 지정하면 확정돼요.</p><label>분류<select name="kind">${['일상','식사','운동','업무','휴식','감정','공부'].map(k=>`<option ${l.kind===k?'selected':''}>${k}</option>`).join('')}</select></label><label>내용<textarea name="text" rows="5" maxlength="5000">${esc(l.text)}</textarea></label><fieldset id="log-meal-fields" ${l.kind!=='식사'?'hidden disabled':''}>${l.expenseId?'<p class="hint">기존 지출과 연결된 식사예요. 금액·결제 시간·영수증은 ‘영수증·거래 보기’에서 수정해요. 식사에 금액을 다시 추가하지 않아요.</p>':mealExpenseFields({mealAmount:l.money?.amount,mealMerchant:l.money?.merchant,mealPayment:l.money?.payment,mealCategory:l.money?.category,splits:l.money?.splits},true)+moneyScopeFields(l.money||{})}${nutritionFields(l.nutrition||{},esc)}</fieldset>${photoField('editor',editorPhotos,l.kind==='식사'&&!l.expenseId?'meal-receipt':'')}<p class="error" id="form-error" role="alert"></p><button class="primary">기록 저장</button>${btn('기록 삭제',legacy?'delete-legacy':'delete-log',id,'danger')}</form>`)}
async function taskEditor(id,due=null){const existing=id?data.tasks.find(t=>t.id===id):null;if(id&&!existing){notify('삭제되었거나 찾을 수 없는 할 일이에요. 목록을 다시 확인해주세요.');return}const t=existing||{title:'',note:'',dueDate:due??(view==='tasks'&&taskScope==='today'?todayKey():null),dueTime:'',listName:view==='tasks'&&taskListFilter!=='전체'?taskListFilter:'할 일',flagged:view==='tasks'&&taskScope==='flagged'};await openEditor(id?'할 일 수정':'할 일 추가',`<form data-form="task-editor" data-id="${id||''}" data-original="${esc(JSON.stringify(existing||t))}">${field('title','제목',t.title,'text','required maxlength="200"')}<label>메모<textarea name="note" rows="3" maxlength="3000">${esc(t.note)}</textarea></label><div class="row-actions" aria-label="기한 빠른 선택">${btn('오늘','task-quick-date','today','small-button')}${btn('내일','task-quick-date','tomorrow','small-button')}${btn('기한 없음','task-quick-date','none','small-button')}</div><label class="switch-label"><input type="checkbox" id="task-date-toggle" name="hasDate" ${t.dueDate?'checked':''}>날짜 지정</label><div id="task-date-fields" ${!t.dueDate?'hidden':''}><div class="fields">${field('dueDate','기한 날짜',t.dueDate||date,'date',t.dueDate?'required':'')}${field('dueTime','시간 (선택)',t.dueTime||'','time')}</div></div><p class="hint">날짜를 끄면 기한 없이 목록에 보관돼요.</p>${field('listName','목록',t.listName,'text','required maxlength="80" list="reminder-list-names"')}<datalist id="reminder-list-names">${[...new Set(data.tasks.map(t=>t.listName))].map(name=>`<option value="${esc(name)}">`).join('')}</datalist><label class="switch-label"><input type="checkbox" name="flagged" ${t.flagged?'checked':''}>중요 표시</label><p class="error" id="form-error" role="alert"></p><button class="primary">저장</button>${id?btn('할 일 삭제','delete-task',id,'danger',originalAttribute(esc,existing)):''}</form>`)}
function prepareFieldAutosave(form,collection){const owner=key,k=date,initial=Object.fromEntries(new FormData(form)),fields=collection==='diary'?['mood','note','entry','tomorrow']:Object.keys(initial),status=form.querySelector(collection==='diary'?'#diary-status':'#life-status');const session=createFieldAutosave({initial,fields,existed:!!data[collection][k],isCurrent:()=>owner===key,save:mutate=>commit(d=>{if(owner!==key)throw Error('계정이 바뀌어 저장을 중단했어요.');d[collection][k]=mutate(d[collection][k])},{paint:false})});const context={save:session,status,owner};fieldAutosaves.set(form,context);return context;}
async function saveFieldForm(selector,collection){const form=$(selector);if(!form)return false;const context=fieldAutosaves.get(form)||prepareFieldAutosave(form,collection);if(!form.checkValidity()){context.unsaved=true;if(context.status)context.status.textContent='입력 범위를 확인해주세요. 아직 저장되지 않았어요.';return false}const values=Object.fromEntries(new FormData(form));context.unsaved=true;if(context.status)context.status.textContent='저장 중…';try{const ok=await context.save(values);if(ok&&JSON.stringify(Object.fromEntries(new FormData(form)))===JSON.stringify(values))context.unsaved=false;if(form.isConnected&&context.owner===key&&context.status)context.status.textContent=ok?'저장됨 · '+timeNow():'저장하지 못했어요. 입력 내용을 보관한 뒤 다시 확인해주세요.';return ok}catch(error){if(form.isConnected&&context.status)context.status.textContent='저장 실패: '+error.message;return false}}
async function saveDiary(){return saveFieldForm('#diary-form','diary')}
async function saveLife(){return saveFieldForm('#life-form','life')}
document.addEventListener('toggle',e=>{if(e.target.id==='life-health-details'&&e.target.isConnected)lifeHealthOpen=e.target.open},true);
document.addEventListener('input',async e=>{if(e.target.closest('[data-form=capture]')){if(e.target.id==='capture-text'){syncCaptureKindFromText();refreshWorkoutSetsHost()}rememberCapture(e.target.id==='capture-time');}if(e.target.closest('#diary-form')&&!e.target.closest('#ai-result'))await saveDiary();if(e.target.closest('#life-form')){paintLifeWater();await saveLife()}});
document.addEventListener('change',async e=>{
 if(e.target.matches('[data-workout-field]')){
  const {source,log,item,set:setIndex,workoutField}=e.target.dataset;
  try{
   const patch={};patch[workoutField]=e.target.value;
   await mutateWorkoutSets(source,log,items=>updateStrengthSet(items,Number(item),Number(setIndex),patch),e.target);
  }catch(error){notify(error.message);if(source==='capture')refreshWorkoutSetsHost();else await render()}
  return;
 }
 healthFlow.change(e);
 const t=e.target;if(t.name==='kind'&&t.closest('[data-form=favorite]')){const form=t.closest('form'),video=t.value==='영상',fields=$('#favorite-nutrition');if(fields){fields.hidden=t.value!=='식사';fields.disabled=t.value!=='식사'}const textFields=form?.querySelector('#favorite-text-fields'),videoFields=form?.querySelector('#favorite-video-fields');if(textFields)textFields.hidden=video;if(videoFields)videoFields.hidden=!video;const textInput=form?.querySelector('#favorite-text-fields [name=text]'),urlInput=form?.querySelector('[name=url]');if(textInput)textInput.required=!video;if(urlInput)urlInput.required=video}if(t.matches('[data-split-toggle]')){const fields=t.closest('.payment-splits').querySelector('.payment-split-fields');fields.hidden=!t.checked;fields.disabled=!t.checked}if(t.name==='kind'&&t.closest('[data-form=log]')){const fields=$('#log-meal-fields');fields.hidden=t.value!=='식사';fields.disabled=t.value!=='식사';const old=data.logs.find(l=>l.id===t.closest('form').dataset.id);t.closest('form').querySelectorAll('[data-act=choose-photo]').forEach(b=>b.dataset.read=t.value==='식사'&&!old?.expenseId?'meal-receipt':'');$('#form-error').textContent=[old?.money&&t.value!=='식사'?'분류를 바꾸면 식사 지출 연결도 해제돼요. 원하지 않으면 식사로 되돌려주세요.':'',old?.nutrition&&t.value!=='식사'?'식사 분류를 해제하면 영양정보도 함께 정리돼요.':'',old?.workoutFeedback&&t.value!=='운동'?'운동 분류를 해제하면 운동 느낌도 함께 정리돼요.':''].filter(Boolean).join(' ')}if(t.name==='muscles'&&t.closest('[data-form=workout-feeling]')){stashFeelingMuscles(t.closest('[data-form=workout-feeling]'));paintMuscleMap()}
 if(t.id==='purchase-chart-family'){purchaseChartFamily=t.value;await render()}if(t.id==='task-date-toggle'){$('#task-date-fields').hidden=!t.checked;$('#task-date-fields [name=dueDate]').required=t.checked}if(t.id==='task-list-filter'){taskListFilter=t.value;await render()}if(t.id==='selected-date'&&isDate(t.value)){date=t.value;await render()}
 if(t.closest('[data-form=capture]')){if(t.name==='mode')syncCaptureEndVisibility();rememberCapture(t.id==='capture-time')}
 if(t.dataset.routine&&!future())await commit(d=>applyShownRoutineStep(d,date,t.dataset.routine,t.dataset.step,t,executionTime(),routineAction),{undo:true,message:'루틴 실행을 저장했어요.'});
 if(t.dataset.task)await commit(d=>taskComplete(d,t.dataset.task,t.checked,todayKey(),timeNow()),{undo:true,message:'할 일 상태를 저장했어요.'});
 if(t.id==='import-file')await importFile(t.files[0]);
});
document.addEventListener('click',async e=>{
 const waterButton=e.target.closest('[data-act=life-water-add]');if(waterButton){const input=$('#life-form [name=water]');if(input){input.value=String(Math.max(0,Math.min(20000,(Number(input.value)||0)+Number(waterButton.dataset.id))));paintLifeWater();await saveLife()}return}

 const muscleLog=e.target.closest('[data-muscle-log]');if(muscleLog){await logEditor(muscleLog.dataset.muscleLog);return}
 const region=e.target.closest('[data-muscle]');if(region){toggleMuscle(region.dataset.muscle);return}
 if(e.target.id==='selected-date'){try{e.target.showPicker?.()}catch{}return}
 const b=e.target.closest('button');if(!b)return;
 if(b.dataset.group){view=groupDestination(b.dataset.group,lastGroupViews);await render();return}
 if(b.dataset.view){view=b.dataset.view;if(view==='compare'&&date>todayKey())date=todayKey();await render();return}
 const act=b.dataset.act,id=b.dataset.id,actionDate=date;
 if(act?.startsWith('notification')&&await reminders.action(act))return;
 if(act==='history-dates-more'){historyDateLimit+=60;await render();return}
 if(act==='history-more'){historyRecordLimit+=100;await render();return}
 if(act==='diary-search-more'){diarySearchLimit+=30;await render();return}
 if(act==='open-diary-date'){date=id;view='diary';await render();return}
 if(act==='study-search-reset'){studyHistory={subjectId:'',query:'',limit:60};await render();return}
 if(act==='study-history-more'){studyHistory.limit+=60;await render();return}
 if(act==='study-edit-time'){await logEditor(id);return}
 if(act?.startsWith('taxpay-')&&await taxPaymentFlow.action(act,id))return;
 if(act?.startsWith('tax-')&&await taxFlow.action(act,id))return;
 if(act?.startsWith('income-')&&await incomeFlow.action(act,id))return;
 if(act?.startsWith('study-')&&await studyFlow.action(act,id))return;

 if(act==='meal-expense-link'){const owner=key,meal=data.logs.find(l=>l.id===id);if(meal?.kind!=='식사')return;const opened=structuredClone(meal),logs=structuredClone(data.logs),{openMealExpenseLink}=await import('./meal-expense-link.js');if(owner!==key)return;openMealExpenseLink({meal:opened,logs,esc,async onSave(expenseId){if(owner!==key)throw Error('계정이 바뀌었어요.');assertRecordUnchanged(data.logs.find(l=>l.id===id),opened);if(expenseId)assertRecordUnchanged(data.logs.find(l=>l.id===expenseId),logs.find(l=>l.id===expenseId));return await commit(d=>{assertRecordUnchanged(d.logs.find(l=>l.id===id),opened);if(expenseId)assertRecordUnchanged(d.logs.find(l=>l.id===expenseId),logs.find(l=>l.id===expenseId));d.logs=linkMealToExpense(d.logs,id,expenseId)},{undo:true,message:expenseId?'기존 지출과 연결했어요. 금액은 한 번만 집계해요.':'연결만 해제했어요. 지출은 그대로 남아 있어요.'})}});return}
 if(act==='purchase-import'){const owner=key,{openPurchaseImport,applyPurchaseProposals}=await import('./purchase-import.js');if(owner!==key)return;openPurchaseImport({getLogs:()=>data.logs,isCurrent:()=>owner===key,esc,async onSave(proposals){if(owner!==key)throw Error('계정이 바뀌었어요.');let result;const ok=await commit(d=>{result=applyPurchaseProposals(d.logs,proposals)},{undo:true,paint:false});if(ok){await render();notify(result.changed+'건 상품 정리 · '+result.skipped+'건 유지/보류',true)}return ok;}});return}
 if(act==='purchase-review'){const owner=key,log=structuredClone(data.logs.find(l=>l.id===id));if(!log?.money?.order)return;const {openPurchaseReview,applyReviewedPurchase}=await import('./purchase-review.js');if(owner!==key)return;openPurchaseReview({log,esc,async onSave(items){if(owner!==key)throw Error('계정이 바뀌었어요.');return await commit(d=>{const current=d.logs.find(l=>l.id===id);applyReviewedPurchase(current,log,items)},{undo:true,message:'상품 정보를 저장했어요.'})}});return}
 if(act==='shopping-categories'){const ownerKey=key;const {openShoppingCategories,applyShoppingCategories}=await import('./shopping-categories.js');if(ownerKey!==key)return;openShoppingCategories({getLogs:()=>data.logs,isCurrent:()=>ownerKey===key,esc,notify,async onSave(patches){if(ownerKey!==key)return false;let result;const ok=await commit(d=>{result=applyShoppingCategories(d.logs,patches)},{undo:true});return ok?result:false}});return}
 if(act==='shopping-link-existing'){try{const form=$('#editor [data-form=shopping-order]'),v=Object.fromEntries(new FormData(form));if(form.dataset.preview!==JSON.stringify([v.raw,v.platform]))throw Error('주문 원문이 바뀌었어요. 읽은 값을 다시 확인해주세요.');const before=shoppingLinkBefore.get(v.linkId);if(!before)throw Error('연결할 기존 결제를 선택해주세요.');const money={type:'expense',amount:Number(v.amount),order:{platform:v.platform,id:v.orderId.trim(),item:v.item.trim()}};if(!isDate(v.date)||!Number.isSafeInteger(money.amount)||money.amount<=0)throw Error('날짜와 금액을 확인해주세요.');const ok=await commit(d=>linkShoppingOrder(d.logs,{id:v.linkId,before,date:v.date,money}),{undo:true,message:'기존 결제에 주문번호를 연결했어요. 지출 합계는 그대로예요.'});if(ok)$('#editor').close()}catch(error){$('#form-error').textContent=error.message}return}
 if(act==='shopping-connect'){const ownerKey=key;try{const {openShoppingConnect}=await import('./shopping-connect.js');if(key!==ownerKey)return;openShoppingConnect({esc,today:todayKey,getLogs:()=>data.logs,isCurrent:()=>key===ownerKey,async onLink(patch){if(key!==ownerKey)throw Error('계정이 바뀌었어요.');let issue;const ok=await commit(d=>{try{return linkShoppingOrder(d.logs,patch)}catch(e){issue=e;throw e}},{undo:true,message:'기존 결제에 주문번호를 연결했어요.'});if(!ok&&issue)throw issue;return ok?1:false},async onRefresh(patches){if(key!==ownerKey)throw Error('계정이 바뀌었어요.');let issue;const ok=await commit(d=>{try{for(const p of patches){applyShoppingRefresh(d.logs,p)}}catch(e){issue=e;throw e}},{undo:true,message:'쇼핑 주문을 갱신했어요.'});if(!ok&&issue)throw issue;return ok?patches.length:false},async onImport(rows){if(key!==ownerKey)throw Error('계정이 바뀌었어요.');let count=0;const ok=await commit(d=>{for(const row of rows){if(duplicateOrder(d.logs,row.money,row.date))continue;d.logs.push({id:uid(),date:row.date,time:row.time||'',kind:'가계부',memo:true,money:row.money,text:moneyText(row.money)});count++}},{undo:true,message:'쇼핑 주문을 가져왔어요.'});return ok?count:false},notify});}catch(error){notify(error.message||'쇼핑몰 연결 화면을 열지 못했어요.')}return}
 if(act==='nutrition-label'){try{const host=b.closest('.nutrition-fields'),n=parseNutritionLabel(host.querySelector('[data-nutrition-label]').value);for(const [key,value]of Object.entries(n))host.querySelector('[name=meal'+key+']').value=value;if(host.closest('[data-form=capture]'))rememberCapture();notify('읽은 영양정보를 채웠어요. 기준량과 이번에 먹은 양을 확인한 뒤 저장해주세요.')}catch(error){notify(error.message)}return}
 if(act==='nutrition-scale'){try{const host=b.closest('.nutrition-fields'),values=Object.fromEntries([...host.querySelectorAll('input[name]')].map(input=>[input.name,input.value])),n=scaleNutrition(readNutrition(values),Number(id));for(const [name,value]of Object.entries(nutritionValues(n)))host.querySelector('[name='+name+']').value=value;if(host.closest('[data-form=capture]'))rememberCapture();notify('지금 표시된 영양정보를 '+(id==='0.5'?'절반으로':'2배로')+' 바꿨어요. 식사 내용과 양도 확인해주세요.')}catch(error){notify(error.message)}return}
 if(act==='add-payment-split'){const rows=b.closest('.payment-splits').querySelector('.payment-split-rows');if(rows.children.length<6)rows.insertAdjacentHTML('beforeend',paymentSplitRow({method:'',amount:''},esc));else notify('결제수단은 최대 6개까지 나눌 수 있어요.');return}if(act==='remove-payment-split'){b.closest('.payment-split-row').remove();return}if(act==='shopping-import'){await shoppingImportEditor();return}if(act==='shopping-preview'){try{shoppingImportPreview()}catch(error){$('#form-error').textContent=error.message}return}
 if(act==='workout-rest'){
  const item=b.closest('[data-workout-item]');
  const source=b.dataset.source||'capture';
  const logId=b.dataset.log||'';
  const itemIndex=Number(b.dataset.item??item?.dataset.workoutItem);
  restTimer.start(Number(id),Number.isInteger(itemIndex)?restAnchor(source,logId,itemIndex):restTimer.anchor);
  restTimer.attach();
  return;
 }
 if(act==='workout-set-start'){restTimer.stop();notify('휴식 측정을 끝냈어요.');return}
 if(act==='workout-set-done'){
  if(date!==todayKey()){notify('과거 기록에서는 휴식 타이머를 시작하지 않아요.');return}
  const source=b.dataset.source||'capture',logId=b.dataset.log||'',itemIndex=Number(b.dataset.item),setIndex=Number(b.dataset.set);
  const key=`${itemIndex}:${setIndex}`,doneMap=workoutDoneMap(source,logId),wasDone=!!doneMap[key];
  setWorkoutDone(source,logId,itemIndex,setIndex,!wasDone);
  if(wasDone){restTimer.stop();notify('세트 완료를 취소했어요.');}
  else continueRestAfterSetDone(source,logId,itemIndex);
  if(source==='capture')refreshWorkoutSetsHost();else await render();
  return;
 }
 if(act==='workout-set-add'){
  try{await mutateWorkoutSets(b.dataset.source||'capture',b.dataset.log||'',items=>addStrengthSet(items,Number(b.dataset.item)),b);notify('세트를 추가했어요.');}
  catch(error){notify(error.message)}
  return;
 }
 if(act==='workout-set-remove'){
  try{
   const source=b.dataset.source||'capture',logId=b.dataset.log||'',itemIndex=Number(b.dataset.item),setIndex=Number(b.dataset.set);
   await mutateWorkoutSets(source,logId,items=>removeStrengthSet(items,itemIndex,setIndex),b);
   if(source==='log'&&logId){replaceLiveWorkoutDone(shiftSetDoneMarks(liveWorkoutDone,itemIndex,setIndex,logId));await render()}
   else{const draft=drafts[date]||{};drafts[date]={...draft,workoutSetDone:shiftSetDoneMarks(draft.workoutSetDone||{},itemIndex,setIndex)};scheduleDrafts();refreshWorkoutSetsHost()}
   notify('세트를 삭제했어요.');
  }
  catch(error){notify(error.message)}
  return;
 }
 if(act==='workout-append-line'){await appendWorkoutFromUi(b);return}
 if(act==='muscle-side'){const host=b.closest('#muscle-map-host,.muscle-recency');host.querySelector('.anatomy-canvas').dataset.visibleSide=id;host.querySelectorAll('[data-act=muscle-side]').forEach(button=>button.setAttribute('aria-pressed',String(button.dataset.id===id)));return}
 if(act==='muscle-zoom'){const host=$('#muscle-map-host');host.querySelectorAll('svg').forEach(svg=>svg.setAttribute('viewBox',svg.getAttribute('data-'+id+'-viewbox')));host.querySelectorAll('[data-act=muscle-zoom]').forEach(button=>button.setAttribute('aria-pressed',String(button.dataset.id===id)));return}
 if(act==='muscle-exercise'){const form=$('#editor [data-form=workout-feeling]');if(!form)return;stashFeelingMuscles(form);form.dataset.exercise=id;loadFeelingMuscles(form,id);paintMuscleMap();return}
 if(act==='workout-feeling'){await workoutFeelingEditor(id);return}if(act==='delete-workout-feeling'){const opened=JSON.parse(b.closest('form').dataset.original);if(await commit(d=>{const l=d.logs.find(l=>l.id===id);assertRecordUnchanged(l,opened);delete l.workoutFeedback},{undo:true,message:'운동 느낌을 삭제했어요. 운동 원문은 유지돼요.'}))$('#editor').close();return}
 if(act==='body-weight'){const input=$('#body-form [name=weight]');input.scrollIntoView({block:'center'});input.focus();return}
 if(act==='fitness-profile'){if(isDate(id))date=id;view='life';await render();const input=$('#body-form [name=weight]');input.scrollIntoView({block:'center'});input.focus();return}
 if(act==='market-chart'){await marketChart(id);return}if(act==='refresh-quotes'){if(!assetSummary(data.logs,todayKey()).accounts.some(r=>r.asset.holding?.market==='COIN'))notify('먼저 보유 코인을 추가해주세요.');else await refreshQuotes();return}if(act==='new-holding'){await assetEditor('','',true);return}
 if(act==='read-saved-photo'){await rereadPhoto(id,b.dataset.target,b.dataset.read);return}
 if(act==='choose-photo'){if(b.dataset.target==='capture')rememberCapture();photoPicker.open({target:b.dataset.target,read:b.dataset.read||'',source:b.dataset.source,photoKey:key,k:date,token:editorPhotoToken});return}if(!act)return;
 if(act==='plan-tomorrow'){date=shiftDate(todayKey(),1);view='day';await render();$('#plan-text')?.focus();return}
 if(act==='focus-capture'){const mode=captureModeForShortcut({uiDesign,futureDay:date>todayKey()});if(mode){drafts[date]={...(drafts[date]||{}),mode};await render()}const input=$('#capture-text')||$('#plan-text');input?.scrollIntoView({behavior:'smooth',block:'center'});input?.focus({preventScroll:true});return}
 if(act==='focus-routine'){const target=document.getElementById('routine-run-'+id);target?.scrollIntoView({behavior:'smooth',block:'center'});target?.focus({preventScroll:true});return}
 if(act==='compare-week'){compareLeft=shiftDate(date,-7);await render();return}
 if(act==='compare-near'){if(isDate(id)&&id<date){compareLeft=id;await render()}return}
 if(act==='compare-preset'){compareLeft=monthBefore(date,Number(id));await render();return}
 if(act==='review-shift'){date=shiftDate(date,Number(id));await render();return}
 if(act==='favorite-search-reset'){favoriteQuery='';await render();return}
 if(act==='new-video-favorite'){await openEditor('영상 즐겨찾기',features.favoriteEditor({kind:'영상'}));return}
 if(act==='open-video-favorite'){await openVideoFavorite(id);return}
 if(act==='new-favorite'||act==='edit-favorite'){await openEditor('식사·운동·영상 즐겨찾기',features.favoriteEditor(data.favorites.find(t=>t.id===id)||{kind:id==='영상'?'영상':undefined}));return}
 if(act==='favorite-log'){const l=data.logs.find(l=>l.id===id);if(l)await openEditor('즐겨찾기로 저장',features.favoriteEditor({kind:l.kind,title:l.text.slice(0,100),text:l.text,...(l.nutrition?{nutrition:l.nutrition}:{})}));return}
 if(act==='favorite-capture'){rememberCapture();const draft=drafts[date];if(!document.querySelector('[data-form=capture]').reportValidity())return;if(!draft.text.trim()){notify('먼저 저장할 내용을 적어주세요.');return}await openEditor('즐겨찾기로 저장',features.favoriteEditor({kind:draft.kind,title:draft.text.slice(0,100),text:draft.text,...(draft.kind==='식사'?{nutrition:readNutrition(draft)}:{})}));return}
 if(act==='delete-favorite'){const opened=openedFor(b,'favorites');if(!opened){notify('삭제할 즐겨찾기를 다시 확인해주세요.');return}await commit(d=>{d.favorites=removeUnchangedFavorite(d.favorites,id,opened)},{undo:true,message:'즐겨찾기를 삭제했어요. 기존 활동 기록은 그대로 남아요.'});return}
 if(act==='use-favorite'){const t=data.favorites.find(t=>t.id===id);if(!t)return;if(t.kind==='영상'){await openVideoFavorite(id);return}if(date>todayKey()){notify('오늘이나 지난 날짜를 선택한 뒤 불러와주세요.');return}if(view==='day')rememberCapture();const draft=drafts[date]||{};if(draft.text?.trim()){notify('작성 중인 내용을 먼저 기록하거나 비운 뒤 불러와주세요.');return}drafts[date]={...draft,kind:t.kind,text:t.text,manualKind:true,...nutritionValues(t.nutrition)};captureKind=t.kind;view='day';await render();$('#capture-text').focus();notify('입력칸에 불러왔어요. 내용과 시간을 확인한 뒤 기록해주세요.');return}
 if(act==='photo-open'){await openPhoto(id);return}if(act==='photo-close'){$('#photo-viewer').close();return}if(act==='photo-download'){const blob=await photoStore.get(id);if(blob)download(blob,'haze-flow-photo-'+id+'.jpg','image/jpeg');else notify('사진 파일을 찾을 수 없어요.');return}if(act==='remove-photo'){await removePhoto(b.dataset.target,id);return}if(act==='app-settings'){await openEditor('설정',`<form data-form="app-settings"><fieldset class="capture-mode-switch"><legend>Today 화면 디자인</legend><label><input type="radio" name="uiDesign" value="classic" ${uiDesign==='classic'?'checked':''}><span>기존 디자인</span></label><label><input type="radio" name="uiDesign" value="life" ${uiDesign==='life'?'checked':''}><span>새 디자인</span></label></fieldset><p class="hint">새 디자인은 Today 화면에만 적용돼요. 기록·동기화·다른 화면은 그대로예요. 기본값은 기존 디자인이에요.</p><p class="error" id="form-error" role="alert"></p><button class="primary">저장</button></form>`);return}
 if(act==='theme'){theme=theme==='light'?'dark':'light';try{await recordStorage.setItem(key+'-theme',theme)}catch{}applyTheme();return}
 if(act.startsWith('view-')){if(isDate(id))date=id;view=act.slice(5);await render();return}
 if(act==='dashboard-date'){if(isDate(id)){date=id;await render()}return}if(act==='dashboard-today'){date=todayKey();await render();return}
 if(act==='whiteboard-open'){view='tasks';taskScope='all';history.pushState({hazeBoard:true},'',location.pathname+location.search+'#dashboard');whiteboardMode=true;whiteboardScope='today';whiteboardDate=todayKey();date=todayKey();await render();return}if(act==='whiteboard-close'){whiteboardMode=false;await render();return}if(act==='whiteboard-scope'){whiteboardScope=id;await render();return}
 if(act==='task-scope'){taskScope=id;await render()}if(act==='new-goal'){await taskEditor();$('#editor-title').textContent=id.startsWith('올해 목표')?'올해 목표 추가':'버킷리스트 추가';$('#editor [name=listName]').value=id;return}if(act==='goal-step'){await taskEditor(null,date);$('#editor-title').textContent='목표를 위한 작은 실천';$('#editor [name=note]').value='목표: '+(data.tasks.find(t=>t.id===id)?.title||'');return}if(act==='calendar-month'){const d=new Date(date+'T12:00:00');d.setDate(1);d.setMonth(d.getMonth()+Number(id));date=todayKey(d);await render();return}if(act==='task-quick-date'){const hasDate=id!=='none';$('#task-date-toggle').checked=hasDate;$('#task-date-fields').hidden=!hasDate;const input=$('#task-date-fields [name=dueDate]');input.required=hasDate;if(hasDate)input.value=shiftDate(todayKey(),id==='tomorrow'?1:0);else $('#task-date-fields [name=dueTime]').value='';return}if(act==='new-task')await taskEditor();if(act==='new-task-day')await taskEditor(null,date);if(act==='task-bulk-paste'){await taskBulkPasteEditor();return}if(act==='task-bulk-preview'){try{taskBulkPastePreview()}catch(error){const host=$('#task-bulk-preview');if(host)host.innerHTML='';$('#form-error').textContent=error.message}return}if(act==='flag-task'){await commit(d=>{applyShownFlag(d.tasks,id,b,setTaskFlag)});return}if(act==='capture-category'){rememberCapture();applyCaptureKind(id,{manual:true});await render()}if(act==='capture-now'){$('#capture-time').value=timeNow();rememberCapture();drafts[date].manual=false;updateCapturePreview()}if(act==='new-event')await eventEditor();
 if(act==='edit-event')await eventEditor(id);
 if(act==='edit-routine')await routineEditor(id);
 if(act==='new-routine')await routineEditor();
 if(act==='reuse-meal'){try{if(date>todayKey())throw Error('오늘이나 지난 날짜에서 불러와주세요.');rememberCapture();const meal=data.logs.find(l=>l.id===id&&l.date<=date);drafts[date]={...reuseMealDraft(drafts[date]||{},meal),manualKind:true};captureKind='식사';await render();$('#capture-text').focus();notify('식사를 불러왔어요. 먹은 양과 영양정보를 확인한 뒤 저장해주세요.')}catch(error){notify(error.message)}return}
 if(act==='health-import'){healthFlow.open();return}
 if(act==='health-promote'){await commit(d=>{promotePaintedHealth(d.logs,b)},{undo:true,message:'별도 운동으로 남겼어요.'});return}
 if(act==='health-link'){let draft;try{draft=paintedHealthLink(b)}catch(error){notify(error.message);return}const {row,choices}=draft;await openEditor('기존 운동과 연결',`<form data-form="health-link" data-id="${esc(row.id)}" data-original="${esc(JSON.stringify(row))}" data-targets="${esc(JSON.stringify(choices))}"><p>${esc(row.text)} · ${row.date} ${row.time}–${row.endTime}</p><label>연결할 운동<select name="target" required>${choices.map(l=>`<option value="${esc(l.id)}">${esc((l.time||'')+' '+String(l.text||'').split('\n')[0].slice(0,70))}</option>`).join('')}</select></label><p class="hint">기존 중량·횟수·사진을 유지하고 건강 측정값만 연결해요.</p><p id="form-error" class="error" role="alert"></p>${choices.length?'<button class="primary">연결하기</button>':'<p>같은 날짜에 연결할 운동이 없어요. 별도 운동으로 남길 수 있어요.</p>'}</form>`);return}
 if(act==='exercise-picker'){const host=b.closest('[data-workout-picker-target]');await exercisePicker({source:host?.dataset.workoutPickerTarget==='log'?'log':'capture',logId:host?.dataset.workoutPickerLog||''});return}
 if(act==='previous-workout'){rememberCapture();if(drafts[date]?.text?.trim()){notify('작성 중인 내용을 먼저 기록하거나 비워주세요.');return}const previous=data.logs.filter(l=>l.kind==='운동'&&!l.sourceId&&l.date<=date&&workoutSession(l.text).exercises.length).sort((a,b)=>(b.date+(b.time||'')).localeCompare(a.date+(a.time||'')))[0];if(!previous){notify('불러올 운동이 없어요. 종목마다 한 줄씩 첫 운동을 남겨주세요.');return}drafts[date]={...drafts[date],kind:'운동',text:previous.text,mode:'activity',manualKind:true,workoutPlan:previous.workoutPlan||previous.text,workoutSetDone:{}};await render();$('#capture-text').focus();notify(previous.date+' 운동을 불러왔어요. 바뀐 숫자만 고쳐주세요.');return}
 if(act==='body-import'){await bodyImportEditor();return}if(act==='body-preview'){try{bodyImportPreview()}catch(error){$('#body-import-preview').textContent='';$('#form-error').textContent=error.message}return}if(act==='body-template'){download('\uFEFF날짜,체중,골격근량,체지방량,체지방률\n'+todayKey()+',,,,\n','hazeflow-body-template.csv','text/csv;charset=utf-8');return}if(act==='body-date'){date=id;view='life';await render();return}
 if(act==='money-import'){await moneyImportEditor();return}if(act==='money-preview'){try{moneyImportPreview()}catch(error){$('#money-import-preview').textContent='';$('#form-error').textContent=error.message}return}if(act==='money-diagnose'){await moneyDiagnoseEditor();return}if(act==='bank-csv-preview'){await bankCsvPreviewEditor();return}if(act==='bank-csv-show'){try{bankCsvShowPreview()}catch(error){$('#bank-csv-preview').textContent='';$('#form-error').textContent=error.message}return}if(act==='unlink-meal-money'){await commit(d=>{d.logs=d.logs.map(l=>l.id===id?unlinkMealExpense(l):l)},{undo:true,message:'지출 연결만 해제했어요. 식사 기록은 남아 있어요.'});return}if(act==='new-money'){await moneyEditor();return}if(act==='edit-money'){await moneyEditor(id);return}if(act==='money-export'){download(moneyCSV(monthMoney(data.logs.filter(l=>moneyScopeFilter==='all'||l.money&&moneyScope(l.money)===moneyScopeFilter),date.slice(0,7)).rows),'hazeflow-money-'+date.slice(0,7)+'.csv','text/csv;charset=utf-8');return}
 if(act==='edit-log')await logEditor(id);
 if(act==='set-primary-activity'){
  const fingerprint=data.logs.map(l=>({id:l.id,time:l.time,endDate:l.endDate||'',endTime:l.endTime||'',activityTiming:l.activityTiming||null}));
  if(await commit(d=>{setPrimaryPreference(d,id,{deviceId:readDeviceId(localStorage)})},{paint:false})){
   mirrorPrimaryPreference(localStorage,key,data);
   const after=data.logs.map(l=>({id:l.id,time:l.time,endDate:l.endDate||'',endTime:l.endTime||'',activityTiming:l.activityTiming||null}));
   if(JSON.stringify(after)!==JSON.stringify(fingerprint)){notify('대표만 바꿔야 하는데 활동 시간이 바뀌었어요. 기록을 다시 확인해주세요.');}
   await render();
   notify('대표 활동만 바꿨어요. 기록 시간은 그대로예요.');
   account?.sync();
  }
  return
 }
 if(act==='finish-activity'){const at=new Date();if(await commit(d=>{const l=d.logs.find(l=>l.id===id);if(!l)throw Error('활동 기록을 찾지 못했어요. 목록을 다시 확인해주세요.');applyOngoingEnds(d.logs,[id],at)},{undo:true,message:'활동 종료를 이 기기에 저장했어요.'})){syncRestWithSession();account?.sync();if(data.logs.find(l=>l.id===id)?.kind==='공부')await studyFlow.edit(id)}return}
 if(act==='ack-long-run'){if(await commit(d=>{const l=d.logs.find(l=>l.id===id);if(!l)throw Error('활동 기록을 찾지 못했어요. 목록을 다시 확인해주세요.');const interval=activityIntervals(d).get(id);if(!longRunNeedsConfirm(l,interval))return;Object.assign(l,longRunAckFields())},{undo:true,message:'이 활동은 계속 진행 중으로 둘게요. 시간은 바꾸지 않았어요.'}))return}
 if(act==='edit-legacy')await logEditor(id,true);
 if(act==='edit-task')await taskEditor(id);
 if(act==='close-editor'){pendingCaptureStart=null;$('#editor').close();editorPhotoToken++}
 if(act==='close-export')$('#export-panel').close();
 if(act==='export'){$('#export-error').textContent='';$('#export-panel').showModal()}
 if(act==='prev'||act==='next'){const d=new Date(date+'T12:00:00');d.setDate(d.getDate()+(act==='prev'?-1:1)*(['week','review'].includes(view)?7:1));date=todayKey(d);await render()}
 if(act==='today'){date=todayKey();await render()}
 if(act==='open-day'){date=id;view='day';await render()}
 if(act==='history-date'){date=id;await render()}if(act==='month-prev'||act==='month-next'){const d=new Date(date+'T12:00:00');d.setDate(1);d.setMonth(d.getMonth()+(act==='month-prev'?-1:1));date=todayKey(d);await render()}
 if(act==='dismiss')toast.dismiss();
 if(act==='undo'&&undoState){const owner=key,entry=undoState;try{await recordStorage.update(owner,raw=>{if(raw!==entry.after)throw Error('다른 기록이 저장되어 한 번에 되돌릴 수 없어요. 해당 기록에서 수정해주세요.');return JSON.stringify(entry.before)});if(owner!==key)return;dropSetDoneForLogs(changedWorkoutLogIds(entry.after?.logs,entry.before?.logs));data=entry.before;undoState=null;account?.changed();await render();notify('되돌렸어요.')}catch(error){notify(error.message)}}
 if(act.startsWith('routine-')&&!['routine-step'].includes(act)&&!future()){const action={ 'routine-start':'start','routine-done':'done','routine-skip':'skip','routine-reset':'reset'}[act];if(action)await commit(d=>applyShownRoutineAction(d,actionDate,id,b,action,executionTime(),routineAction),{undo:true,message:'이 날짜의 루틴 실행을 저장했어요.'})}
 if(act.startsWith('event-')&&!future())await commit(d=>applyShownEventAction(d,id,b,act.slice(6),executionTime(),eventAction),{undo:true,message:'일정 실행을 저장했어요.'});
 if(act==='delete-log'||act==='delete-legacy'){const opened=openedFor(b,act==='delete-log'?'logs':'exercises');if(!opened){notify('삭제할 기록을 다시 확인해주세요.');return}if(await commit(d=>{if(act==='delete-log')d.logs=removeUnchangedLog(d.logs,id,opened);else d.exercises=removeUnchangedItem(d.exercises,id,opened)},{undo:true,message:'기록을 삭제했어요.'}))$('#editor').close();return}
 if(act==='delete-task'){const opened=openedFor(b,'tasks');if(!opened){notify('삭제할 할 일을 다시 확인해주세요.');return}if(await commit(d=>{d.tasks=removeUnchangedItem(d.tasks,id,opened);syncLog(d,'task:'+id,null)},{undo:true,message:'할 일을 삭제했어요.'}))$('#editor').close();return}
 if(act==='delete-event'){const opened=openedFor(b,'events');if(!opened){notify('삭제할 일정을 다시 확인해주세요.');return}if(await commit(d=>{d.events=removeUnchangedItem(d.events,id,opened);syncLog(d,'event-start:'+id,null);syncLog(d,'event-end:'+id,null)},{undo:true,message:'일정을 삭제했어요.'}))$('#editor').close();return}
 if(act==='archive-routine'||act==='resume-routine'){await commit(d=>{archiveRoutine(d,id,todayKey(),act==='archive-routine')},{undo:true,message:act==='archive-routine'?'오늘부터 반복을 중단했어요. 실행한 과거 기록은 남아요.':'오늘부터 다시 반복해요.'})}
 if(act==='add-step')$('#routine-step-editor').insertAdjacentHTML('beforeend',stepEditor({id:uid(),title:'',minutes:0}));
 if(['step-up','step-down','remove-step'].includes(act)){const row=b.closest('.step-edit');if(act==='step-up'&&row.previousElementSibling)row.previousElementSibling.before(row);if(act==='step-down'&&row.nextElementSibling)row.nextElementSibling.after(row);if(act==='remove-step'){if($('#routine-step-editor').children.length===1)notify('루틴에는 단계가 하나 이상 필요해요.');else row.remove()}}
 if(act==='clear-diary'){const opened=renderedOriginal(b),existed=b.getAttribute('data-existed')==='1';await commit(d=>{if(existed)assertSameDiary(d.diary[actionDate],opened);else if(d.diary[actionDate])throw Error('다른 기기나 화면에서 바뀐 기록이에요. 입력 내용을 따로 보관한 뒤 편집창을 다시 열어주세요.');delete d.diary[actionDate]},{undo:true,message:'일기를 지웠어요.'});}
 if(act==='new-asset'){await assetEditor();return}if(act==='update-asset'){await assetEditor(id);return}if(act==='edit-asset'){await assetEditor('',id);return}if(act==='delete-account-asset'){const opened=renderedOriginal(b);if(!Array.isArray(opened)||!opened.length){notify('삭제할 자산을 다시 확인해주세요.');return}await commit(d=>{d.logs=removeUnchangedAssetAccount(d.logs,id,opened)},{undo:true,message:'자산과 잔액 기록을 삭제했어요.'});return}
 if(act==='delete-asset'){const opened=openedFor(b,'logs');if(!opened){notify('삭제할 잔액 기록을 다시 확인해주세요.');return}if(await commit(d=>{d.logs=removeUnchangedItem(d.logs,id,opened)},{undo:true,message:'잔액 기록을 삭제했어요. 이전 기록이 있으면 그 잔액을 표시해요.'}))$('#editor').close();return}
 if(act==='close-day'){if(date>todayKey()){notify('오늘이나 지난 날짜만 마감할 수 있어요.');return}const shown={getAttribute:name=>b.getAttribute(name)};if(!await saveDiary())return;await commit(d=>{d.diary[date]=applyShownClose(d.diary[date],shown,toggleDiaryClosed)},{undo:true,message:'마감 표시를 변경했어요.'});return}
 if(act==='tomorrow-update'){if(!await saveDiary())return;await commit(d=>updateTomorrowReminder(d,date,d.diary[date]?.tomorrow),{undo:true,message:'할 일 제목을 갱신했어요. 날짜와 목록은 유지했어요.'});return}
 if(act==='tomorrow-reminder'){if(!await saveDiary())return;let added=false;const ok=await commit(d=>{added=addTomorrowReminder(d,date,d.diary[date]?.tomorrow,uid())},{undo:true,paint:false});if(ok){await render();notify(added?'내일 할 일에 추가했어요.':'이 날짜에서 이미 할 일을 추가했어요.',added)}return}
 if(act==='local-draft'){await saveDiary();const text=journalDraft(data,date);if(!text){notify('먼저 활동이나 생활 상태, 짧은 메모를 남겨주세요.');return}await openEditor('오늘 기록으로 일기 초안',`<form data-form="journal-draft" data-date="${date}" data-entry="${esc(data.diary[date]?.entry||'')}" data-existed="${data.diary[date]?'1':'0'}"><p class="hint">${date}에 직접 남긴 기록만 모았어요. 내용과 문장을 확인하고 수정해주세요. 외부 AI로 전송하지 않아요.</p><label>초안<textarea name="draft" rows="15" maxlength="20000">${esc(text)}</textarea></label><label class="body-overwrite"><input name="replace" type="checkbox">기존 일기 대신 저장</label><p class="hint">기본은 기존 일기 뒤에 덧붙여요. 저장 후 되돌릴 수 있어요.</p><p id="form-error" class="error" role="alert"></p><button class="primary">일기에 저장</button></form>`);return}
 if(act==='ai-draft')await generateDiary(b);
 if(act==='use-ai'){const host=$('#ai-result'),text=$('#ai-draft-text')?.value;if(text!==undefined&&host){const k=host.dataset.date||date,ctx=draftContext(host);await commit(d=>{d.diary[k]=applyOpenedJournalDraft(d.diary[k],ctx.entry,text,true,ctx.existed)},{undo:true,message:'AI 초안을 일기에 넣었어요.'})}}
});
const savingForms=new WeakSet();
document.addEventListener('submit',async e=>{
 const form=e.target;if(!form.dataset.form)return;e.preventDefault();if(savingForms.has(form))return;savingForms.add(form);try{const values=Object.fromEntries(new FormData(form)),id=form.dataset.id,type=form.dataset.form,k=date;
 if(await reminders.submit(form,values))return;
 if(type==='app-settings'){const next=readUiDesign(values.uiDesign);try{await recordStorage.setItem(key+'-ui-design',next)}catch{}uiDesign=next;applyUiDesign();$('#editor').close();await render();notify(next==='life'?'Today에 새 디자인을 적용했어요.':'기존 디자인으로 되돌렸어요.');return}
 if(type==='favorite-search'){favoriteQuery=values.query.trim();await render();return}
 if(type==='study-search'){studyHistory={subjectId:values.subjectId,query:values.query.trim(),limit:60};await render();return}
 if(await taxPaymentFlow.submit(form,values))return;
 if(await taxFlow.submit(form,values))return;
 if(await incomeFlow.submit(form,values))return;
 if(await studyFlow.submit(form,values))return;
 if(type==='shopping-order'){try{if(form.dataset.preview!==JSON.stringify([values.raw,values.platform]))throw Error('주문 원문 또는 쇼핑몰이 바뀌었어요. 읽은 값을 다시 확인해주세요.');const money={type:'expense',amount:Number(values.amount),currency:'KRW',merchant:values.merchant.trim(),category:values.category.trim(),payment:values.payment.trim(),order:{platform:values.platform,id:values.orderId.trim(),item:values.item.trim()}},splits=readPaymentSplits(form,money.amount);if(splits){money.splits=splits;money.payment='복합 결제'}else if(money.payment==='복합 결제')money.payment='';if(!isDate(values.date)||values.date>todayKey()||(values.time&&!isTime(values.time))||!validMoney(money))throw Error('주문 날짜와 금액을 확인해주세요.');const ok=await commit(d=>{if(duplicateOrder(d.logs,money,values.date))throw Error('같은 주문번호 또는 같은 날짜·거래처·금액의 거래가 이미 있어요. 기존 거래를 확인해주세요.');if(crossSourceOrderCandidates(d.logs,money,values.date).length&&!values.distinctPurchase)throw Error('다른 쇼핑몰의 같은 날짜·금액 결제와 중복인지 읽은 값을 다시 확인해주세요.');d.logs.push({id:uid(),date:values.date,time:values.time||'',kind:'가계부',memo:true,money,text:moneyText(money)})},{undo:true,message:'쇼핑 주문을 가계부에 저장했어요.'});if(ok)$('#editor').close()}catch(error){$('#form-error').textContent=error.message}return}
 if(type==='planning'){try{await commit(d=>planTasks(d,{text:values.lines,date:k,today:todayKey(),id:uid}),{undo:true,message:'할 일을 계획했어요.'})}catch(error){notify(error.message)}return}
 if(type==='workout-feeling'){try{const exerciseMuscles=stashFeelingMuscles(form);const feedback=readWorkoutFeedback(values,unionFeelingMuscles(exerciseMuscles),exerciseMuscles),l=data.logs.find(l=>l.id===id&&l.kind==='운동'&&!l.sourceId);if(!l)throw Error('운동 기록을 찾을 수 없어요.');if(await commit(d=>{const row=d.logs.find(l=>l.id===id);assertRecordUnchanged(row,JSON.parse(form.dataset.original));if(row.kind!=='운동'||row.sourceId)throw Error('운동 기록이 바뀌었어요.');row.workoutFeedback=feedback},{undo:true,message:'운동 느낌을 저장했어요.'}))$('#editor').close()}catch(error){$('#form-error').textContent=error.message}return}
 if(type==='fitness-profile'){const day=form.dataset.date;if(!isDate(day)||day>todayKey()){notify('신체 정보는 오늘이나 지난 날짜에 저장해주세요.');return}try{const opened=JSON.parse(form.dataset.original||'{}');const ok=await commit(d=>{const next=saveFitnessProfile(d.life[day],opened,values,form.dataset.existed==='1');if(next)d.life[day]=next},{undo:true,message:'신체 정보를 저장했어요.'});if(ok)await render()}catch(error){const status=$('#fitness-status');if(status)status.textContent=error.message;else notify(error.message)}return}
 if(type==='asset'){try{if(!isDate(values.date)||values.date>todayKey())throw Error('잔액은 오늘이나 지난 날짜로 남겨주세요.');const holding=values.holdingMarket?{market:values.holdingMarket,symbol:values.holdingSymbol.trim().toUpperCase(),quantity:Number(values.holdingQuantity)}:undefined;if(holding&&(!validHolding(holding)||values.holdingQuantity===''||values.category!=='investment'))throw Error('투자 구분을 선택하고 종목 코드·보유 수량을 확인해주세요.');const opened=form.dataset.original?JSON.parse(form.dataset.original):null;const ok=await commit(d=>saveAssetSnapshot(d,{id:uid(),accountId:form.dataset.accountId,...values,holding},opened),{undo:true,message:'잔액을 저장했어요.'});if(ok)$('#editor').close()}catch(error){$('#form-error').textContent=error.message}return}
 if(type==='journal-draft'){try{const day=form.dataset.date;if(!isDate(day))return;const ctx=draftContext(form),ok=await commit(d=>{d.diary[day]=applyOpenedJournalDraft(d.diary[day],ctx.entry,values.draft,!!values.replace,ctx.existed)},{undo:true,message:'일기에 초안을 저장했어요.'});if(ok)$('#editor').close()}catch(error){$('#form-error').textContent=error.message}return}
 if(type==='bank-csv-preview'){try{bankCsvShowPreview()}catch(error){$('#bank-csv-preview').textContent='';$('#form-error').textContent=error.message}return}
 if(type==='money-import'){try{if(moneyPreviewText!==values.csv){moneyImportPreview();notify('내용 확인 후 가져오기를 다시 눌러주세요.');return}const rows=moneyImportPreview();let count=0;const ok=await commit(d=>{const plan=planMoneyImport(d.logs,rows,!!values.keepDuplicates);count=plan.accepted.length;for(const row of plan.accepted)d.logs.push({id:uid(),date:row.date,time:row.time||'',kind:'가계부',memo:true,money:row.money,text:moneyText(row.money)})},{undo:true,paint:false});if(ok){$('#editor').close();await render();notify(count+'건을 가져왔어요.',true)}}catch(error){$('#form-error').textContent=error.message}return}
 if(type==='money-quick'){try{if(k>todayKey())throw Error('실제 거래는 오늘이나 지난 날짜에 남겨주세요.');const parsed=parseMoney(values.quick),prior=data.logs.filter(l=>l.money?.type==='expense'&&l.money.merchant===parsed.merchant&&l.date<=k).sort((a,b)=>(b.date+b.time).localeCompare(a.date+a.time))[0],money={...parsed,type:'expense',currency:'KRW',scope:values.scope||'unassigned',payer:(values.payer||'').trim(),category:prior?.money.category||''};if(!validMoney(money))throw Error('거래 내용을 확인해주세요.');await commit(d=>d.logs.push({id:uid(),date:k,time:timeNow(),kind:'가계부',memo:true,money,text:moneyText(money)}),{undo:true,message:'지출을 기록했어요. 분류는 거래 수정에서 바꿀 수 있어요.'})}catch(error){notify(error.message)}return}
 if(type==='money'){try{if(photoBusy.has('editor:'+editorPhotoToken))throw Error('사진 처리와 읽기가 끝난 뒤 저장해주세요.');const money={type:values.type,merchant:values.merchant.trim(),amount:Number(values.amount),currency:'KRW',category:values.category.trim(),payment:values.payment.trim(),scope:values.scope||'unassigned',payer:(values.payer||'').trim(),...(data.logs.find(l=>l.id===id)?.money?.order?{order:data.logs.find(l=>l.id===id).money.order}:{})};const splits=readPaymentSplits(form,money.amount);if(splits){money.splits=splits;money.payment='복합 결제'}else if(money.payment==='복합 결제')money.payment='';if(!isDate(values.date)||values.date>todayKey()||(values.time&&!isTime(values.time))||!validMoney(money))throw Error('날짜와 거래 내용을 확인해주세요.');const ok=await commit(d=>{const old=d.logs.find(l=>l.id===id);if(id)assertRecordUnchanged(old,moneyEditorBaseline);const entry=moneyEditEntry(old,{id:id||uid(),date:values.date,time:values.time||'',money,photos:editorPhotos});if(old)d.logs=d.logs.map(l=>l.id===id?entry:l);else d.logs.push(entry)},{undo:true,message:'거래를 저장했어요.'});if(ok)$('#editor').close()}catch(error){$('#form-error').textContent=error.message}return}
 if(type==='body'){const day=form.dataset.date;if(!isDate(day)||day>todayKey()){notify('측정값은 오늘이나 지난 날짜에 남겨주세요.');return}if(photoBusy.has('body:'+day)){notify('사진 처리 후 저장해주세요.');return}try{const opened=JSON.parse(form.dataset.original||'{}');const ok=await commit(d=>{d.life[day]=saveBodyMeasurement(d.life[day],opened,values,form.dataset.existed==='1')},{undo:true,message:'측정값을 저장했어요.'});if(ok)await render()}catch(error){const status=$('#body-status');if(status)status.textContent=error.message;else notify(error.message)}return}
 if(type==='body-import'){try{if(bodyPreviewText!==values.csv){bodyImportPreview();notify('가져올 내용을 확인한 뒤 가져오기 버튼을 다시 눌러주세요.');return}const rows=bodyImportPreview();const ok=await commit(d=>{d.life=mergeBodyRows(d.life,rows,!!values.overwrite)},{undo:true,message:rows.length+'일의 측정값을 가져왔어요.'});if(ok)$('#editor').close()}catch(error){$('#form-error').textContent=error.message}return}
 if(type==='compare'){if(isDate(values.left)&&isDate(values.right)&&values.left<=values.right&&values.right<=todayKey()){compareLeft=values.left;date=values.right;await render()}else notify('과거 날짜부터 오늘까지의 날짜를 선택해주세요.');return}
 if(type==='favorite'){try{const weekdays=readFavoriteDays(new FormData(form).getAll('weekdays'));const opened=id?JSON.parse(form.dataset.original||'null'):null;const entry=values.kind==='영상'?templateEntry({kind:'영상',title:values.title,text:values.url,note:values.note,weekdays,...(opened?.lastOpenedAt?{lastOpenedAt:opened.lastOpenedAt}:{})},id||uid()):templateEntry({...values,weekdays,...(values.kind==='식사'?{nutrition:readNutrition(values)}:{})},id||uid());const ok=await commit(d=>{if(id)d.favorites=replaceFavorite(d.favorites,entry,opened);else d.favorites.push(entry)},{undo:true,message:'즐겨찾기를 저장했어요.'});if(ok)$('#editor').close()}catch(error){$('#form-error').textContent=error.message}return}
 if(type==='weekly-review'){const start=form.dataset.start;if(!isDate(start)||weekStart(start)!==start)return;try{const opened=JSON.parse(form.dataset.original||'{}');const ok=await commit(d=>{const next=saveWeeklyReview(d.weeklyReviews[start],opened,values,form.dataset.existed==='1');if(next)d.weeklyReviews[start]=next;else delete d.weeklyReviews[start]},{undo:true,message:'이 주의 회고를 저장했어요.'});if(ok)await render()}catch(error){const status=$('#review-status');if(status)status.textContent=error.message;else notify(error.message)}return}
 if(type==='capture'){
  if(future()){notify('실제 활동은 오늘이나 지난 날짜에 남겨주세요. 미래 계획은 일정에 추가해요.');return}
  if(photoBusy.has('capture:'+k)){notify('사진을 처리하고 있어요. 잠시 후 저장해주세요.');return}const text=values.text.trim(),photos=drafts[k]?.photos||[];if(!text&&!photos.length){notify('내용이나 사진을 추가해주세요.');return}const kind=drafts[k]?.manualKind?values.kind:(text?classifyActivity(text):values.kind||'일상');let money,nutrition,end;try{money=mealExpense({...values,kind,text});if(kind==='식사')nutrition=readNutrition(values);end=captureActivityEnd({mode:values.mode,date:k,time:values.time||'',endDate:values.endDate||'',endTime:values.endTime||''})}catch(error){notify(error.message);return}const workoutPlan=kind==='운동'?snapshotWorkoutPlan(drafts[k]?.workoutPlan,text):'';const draftRests=kind==='운동'?drafts[k]?.workoutRests:undefined;const pending={k,values,kind,text,photos,end,money,nutrition,workoutPlan,draftRests,ongoing:ongoingActivities(data)};
  if(shouldConfirmOngoingStart(values.mode,pending.ongoing.length)){await openCaptureOngoingConfirm(pending);return}
  await commitCaptureStart({...pending,endOngoingIds:[]});return
 }
 if(type==='capture-ongoing-confirm'){
  if(!pendingCaptureStart){notify('시작할 활동 내용을 다시 확인해주세요.');$('#editor').close();return}
  const ongoingIds=pendingCaptureStart.ongoing.map(row=>row.log.id);
  const {endIds}=resolveOngoingEndChoices(ongoingIds,new FormData(form).getAll('endId'));
  const ok=await commitCaptureStart({...pendingCaptureStart,endOngoingIds:endIds});
  if(ok)$('#editor').close();
  return
 }
 if(type==='task-bulk-paste'){
  try{
   if(!account?.userId())throw Error('로그인 후 등록할 수 있어요. 할 일은 내 계정에만 저장돼요.');
   if(taskBulkPreviewText!==values.lines){taskBulkPastePreview();notify('내용 확인 후 등록을 다시 눌러주세요.');return}
   const parsed=parseTaskBulkText(values.lines);
   if(!parsed.ok)throw Error(parsed.error);
   const listName=taskListFilter!=='전체'?taskListFilter:'할 일';
   let added=0,dup=0;
   const ok=await commit(d=>{
    const plan=planTaskBulkImport(d.tasks,parsed.rows);
    dup=plan.duplicates.length;
    added=applyTaskBulkImport(d,plan.accepted,{uid,listName,createdOn:todayKey()}).added;
   },{undo:true,paint:false});
   if(ok){$('#editor').close();await render();notify(added?`${added}건을 등록했어요.`+(dup?` 중복 ${dup}건은 건너뛰었어요.`:''):(dup?'모두 이미 있어 추가하지 않았어요.':'추가할 항목이 없어요.'),true)}
  }catch(error){$('#form-error').textContent=error.message}
  return
 }
 if(type==='task-editor'){
  const dueDate=values.hasDate?values.dueDate:null,dueTime=values.hasDate?values.dueTime||'':'';
  if(!values.title.trim()||!values.listName.trim()||(values.hasDate&&!isDate(dueDate))){$('#form-error').textContent='제목과 목록, 지정한 날짜를 확인해주세요.';return}
  const ok=await commit(d=>{const old=d.tasks.find(t=>t.id===id);if(id)assertRecordUnchanged(old,JSON.parse(form.dataset.original));const entry={...old,id:id||uid(),title:values.title.trim(),note:values.note.trim(),listName:values.listName.trim(),dueDate,dueTime,date:dueDate,flagged:!!values.flagged,done:old?.done||false,createdOn:old?.createdOn||todayKey(),completedOn:old?.completedOn||null};if(old)d.tasks=d.tasks.map(t=>t.id===id?entry:t);else d.tasks.push(entry);if(entry.done)syncLog(d,'task:'+entry.id,{date:entry.completedOn||todayKey(),time:d.logs.find(l=>l.sourceId==='task:'+entry.id)?.time||'',kind:'미리알림',text:entry.title+' 완료'})},{undo:true,message:'할 일을 저장했어요.'});if(ok)$('#editor').close();
 }
 if(type==='event'){
  if(!values.title.trim()||!isTime(values.start)||!isTime(values.end)||values.end<=values.start){$('#form-error').textContent='이름을 입력하고 종료를 시작 이후로 정해주세요. 자정을 넘기는 일정은 날짜별로 나눠주세요.';return}
  const ok=await commit(d=>{const old=d.events.find(e=>e.id===id);if(id)assertRecordUnchanged(old,JSON.parse(form.dataset.original));const locked=old?.status==='doing'||old?.status==='done';const entry={...old,id:id||uid(),title:values.title.trim(),date:locked?old.date:values.date,start:values.start,end:values.end,category:old?.category||'life'};if(old)d.events=d.events.map(e=>e.id===id?entry:e);else d.events.push(entry)},{undo:true,message:'일정을 저장했어요.'});if(ok)$('#editor').close();
 }
 if(type==='routine'){
  const days=new FormData(form).getAll('days').map(Number),steps=[...form.querySelectorAll('.step-edit')].map(row=>({id:row.dataset.stepId,title:row.querySelector('[name=stepTitle]').value.trim(),minutes:Number(row.querySelector('[name=stepMinutes]').value||0)}));
  if(!values.title.trim()||!days.length||!steps.length||steps.some(s=>!s.title)){ $('#form-error').textContent='이름, 반복 요일, 실행 단계를 입력해주세요.';return}
  const ok=await commit(d=>{if(id)assertRecordUnchanged(d.routineTemplates.find(t=>t.id===id),JSON.parse(form.dataset.original));setRoutineVersion(d,id||uid(),{title:values.title.trim(),effectiveFrom:values.effectiveFrom,time:values.time||'',days,steps,archived:false})},{undo:true,message:'루틴을 저장했어요. 정한 요일에 자동으로 나타나요.'});if(ok)$('#editor').close();
 }
 if(type==='health-import'){await healthFlow.submit();return}
 if(type==='health-link'){const ok=await commit(d=>{const targets=JSON.parse(form.dataset.targets);d.logs=linkHealthWorkout(d.logs,{healthId:id,targetId:values.target,openedHealth:JSON.parse(form.dataset.original),openedTarget:targets.find(l=>l.id===values.target)})},{undo:true,message:'건강 측정값을 기존 운동과 연결했어요.'});if(ok)$('#editor').close();return}
 if(type==='exercise-picker'){try{const selected=new FormData(form).getAll('exercise').map(i=>exercisePickerRows[Number(i)]).filter(Boolean);if(!selected.length)throw Error('담을 운동을 선택해주세요.');const target=exercisePickerTarget?.source==='log'?exercisePickerTarget:{source:'capture',logId:''};const base=target.source==='log'?(data.logs.find(l=>l.id===target.logId)?.text||''):(drafts[date]?.text||'');const result=appendWorkoutSelection(base,selected);if(!result.added)throw Error('선택한 운동이 이미 들어 있어요. 기존 기록에서 숫자를 수정해주세요.');if(target.source==='log'){if(!target.logId||!data.logs.some(l=>l.id===target.logId&&l.kind==='운동'&&!l.sourceId))throw Error('담을 운동 세션을 찾지 못했어요.');await writeWorkoutText('log',target.logId,result.text,{openedText:base,message:result.added+'종목을 담았어요.'});$('#editor').close();await render();notify(result.added+'종목을 담았어요. 오늘 한 숫자로 수정해주세요.')}else{drafts[date]={...drafts[date],kind:'운동',text:result.text,mode:'activity',manualKind:true};persistDrafts();$('#editor').close();await render();$('#capture-text')?.focus();notify(result.added+'종목을 담았어요. 오늘 한 숫자로 수정해주세요.')}}catch(error){$('#form-error').textContent=error.message}return}
 if(type==='log'){
  if((values.endDate||values.endTime)&&(!isTime(values.time)||!isDate(values.endDate)||!isTime(values.endTime)||new Date(values.endDate+'T'+values.endTime)<new Date(values.date+'T'+values.time)||new Date(values.endDate+'T'+values.endTime)>new Date())){$('#form-error').textContent='종료 날짜와 시간을 함께 입력하고 시작 이후, 현재 이전으로 정해주세요.';return}
  if(values.date>todayKey()){$('#form-error').textContent='실제 활동은 미래 날짜로 옮길 수 없어요.';return}if(photoBusy.has('editor:'+editorPhotoToken)){$('#form-error').textContent='사진을 처리하고 있어요. 잠시 후 저장해주세요.';return}const text=values.text.trim();if(!text&&!editorPhotos.length){$('#form-error').textContent='내용이나 사진을 추가해주세요.';return}
  try{if(values.kind==='식사'){values.splits=readPaymentSplits(form,Number(values.mealAmount));values.nutrition=readNutrition(values)}values.money=mealExpense({...values,text})}catch(error){$('#form-error').textContent=error.message;return}
  const ok=await commit(d=>{if(form.dataset.legacy==='true'){assertRecordUnchanged(d.exercises.find(x=>x.id===id),JSON.parse(form.dataset.original));d.exercises=d.exercises.filter(x=>x.id!==id);d.logs.push({id:uid(),date:values.date,time:values.time,kind:values.kind,text,photos:editorPhotos,...(values.nutrition?{nutrition:values.nutrition}:{}),...(values.money?{money:values.money}:{}),memo:values.mode==='memo',endDate:values.mode==='memo'?'':values.endDate||'',endTime:values.mode==='memo'?'':values.endTime||'',...(values.kind==='운동'?{workoutPlan:snapshotWorkoutPlan('',text)}:{})})}else{const l=d.logs.find(l=>l.id===id);assertActivityEditSafe(l,JSON.parse(form.dataset.original),values);const end=activityEndForEdit(l,values,{endDate:form.dataset.originalEndDate,endTime:form.dataset.originalEndTime});Object.assign(l,{timeEstimated:!!values.timeEstimated&&isTime(values.time),text,date:values.date,time:values.time,kind:values.kind,photos:editorPhotos,memo:values.mode==='memo',...end});if(!end.startedAt)delete l.startedAt;if(!end.endedAt)delete l.endedAt;if(values.kind==='식사'&&values.nutrition)l.nutrition=values.nutrition;else delete l.nutrition;if(values.kind==='운동')l.workoutPlan=snapshotWorkoutPlan(l.workoutPlan,text);else{delete l.workoutFeedback;delete l.workoutPlan}if(values.kind!=='공부')delete l.study;if(values.kind!=='식사'){delete l.money;delete l.expenseId;}else if(form.querySelector('[name=mealAmount]')){const updated=setMealExpense(l,{...values,text});if(updated.money)l.money=updated.money;else delete l.money;if(updated.expenseId)l.expenseId=updated.expenseId;else delete l.expenseId}}},{undo:true,message:'기록을 수정했어요.'});if(ok)$('#editor').close();
 }
 if(type==='diary'){if(photoBusy.has('diary:'+k)){notify('사진을 처리하고 있어요. 잠시 후 저장해주세요.');return}await saveDiary();}if(type==='life')await saveLife();
 if(type==='search'){filter=values.kind;query=values.query.trim();historyRecordLimit=100;diarySearchLimit=30;await render()}
 if(type==='export'){const b=form.querySelector('button[type=submit]');b.disabled=true;try{await exportRecords(values.mode);$('#export-panel').close()}catch(error){$('#export-error').textContent=error.message}finally{b.disabled=false}}
}finally{savingForms.delete(form)}});
async function generateDiary(button){
 if(!aiReady){notify('AI 연결이 아직 설정되지 않았어요. 직접 쓴 일기와 기록은 저장할 수 있어요.');return}
 const k=date,requestKey=key,savedDiary=data.diary[k],d=savedDiary||{};button.disabled=true;button.textContent='초안 쓰는 중…';
 try{const r=await fetch('/api/journal',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({date:k,mood:d.mood,note:d.note,events:data.events.filter(e=>e.date===k&&e.status==='done').map(e=>({title:e.title,status:'done'})),tasks:data.tasks.filter(t=>t.completedOn===k&&t.done).map(t=>t.title),logs:recordsForDate(data,k).map(l=>({time:l.time,text:l.text,kind:l.kind})),exercises:[]}),signal:AbortSignal.timeout(60000)});const result=await r.json();if(!r.ok||!result.draft)throw Error(result.error||'초안이 비어 있어요.');if(view==='diary'&&date===k&&key===requestKey){const host=$('#ai-result');host.innerHTML=`<label>AI 초안 · 확인하고 적용하기<textarea id="ai-draft-text" rows="8">${esc(result.draft)}</textarea></label>${btn('이 초안을 일기에 넣기','use-ai')}`;host.dataset.entry=d.entry||'';host.dataset.existed=savedDiary?'1':'0';host.dataset.date=k;}else notify('날짜나 화면이 바뀌어 초안을 적용하지 않았어요. 원하는 날짜에서 다시 생성해주세요.');}catch(error){notify(error.name==='TimeoutError'?'AI 응답 시간이 길어졌어요. 잠시 후 다시 시도해주세요.':error.message)}finally{button.disabled=false;button.textContent='AI 일기 초안'}
}
function download(content,name,type){const url=URL.createObjectURL(content instanceof Blob?content:new Blob([content],{type}));const a=document.createElement('a');a.href=url;a.download=name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),3000)}
async function exportRecords(mode){
 assertBackupIdle(accountLoading,'export');
 if(recovery){download(recovery,'haze-flow-recovery.json','application/json');return}
 const owner=key,exportDate=date,store=photoStore,data=await readBackupState({storage:recordStorage,key:owner,getKey:()=>key});
 const safeDownload=(...args)=>{assertBackupOwner(owner,key,'내보내기');download(...args)};
 if(mode==='backup'){const {photoBackup}=await import('./photo-export.js');safeDownload(JSON.stringify(await photoBackup(data,store),null,2),`haze-flow-backup-${todayKey()}.json`,'application/json');return}
 if(mode==='image'){await exportImage(data,exportDate,store,()=>owner===key);return}
 if(collectPhotoRefs(data,mode==='all'?null:[exportDate]).length){const {documentZip}=await import('./photo-export.js');const zip=await documentZip(data,[exportDate],store,mode==='all');safeDownload(zip,`haze-flow-${mode==='all'?'all-records':exportDate}.zip`,'application/zip');return}
 safeDownload(mode==='all'?allDocument(data):dayDocument(data,exportDate),`haze-flow-${mode==='all'?'all-records':exportDate}.md`,'text/markdown;charset=utf-8');
}
async function exportImage(data,date,photoStore,isCurrent){
 await document.fonts.ready;const canvas=document.createElement('canvas'),ctx=canvas.getContext('2d'),blocks=[],width=1200,pad=76,refs=new Map(collectPhotoRefs(data,[date]).map(p=>[p.id,p]));
 for(const source of dayDocument(data,date).split('\n')){const photo=source.match(/^!\[.*\]\(photos\/([-a-zA-Z0-9_]+)\.jpg\)$/);if(photo){const ref=refs.get(photo[1]);if(ref){const ratio=Math.min((width-pad*2)/ref.width,480/ref.height);blocks.push({type:'photo',ref,w:ref.width*ratio,h:ref.height*ratio,height:ref.height*ratio+24});}continue}
 const heading=source.startsWith('#'),text=source.replace(/^#{1,3}\s/,'').replace(/^- \[x\] /,'✓ ').replace(/^- \[ \] /,'□ ');ctx.font=`${heading?'600':'400'} 24px sans-serif`;let row='';for(const c of text){if(ctx.measureText(row+c).width>width-pad*2){blocks.push({text:row,heading,height:42});row=c}else row+=c}blocks.push({text:row,heading,height:42});}
 const pages=[];let page=[],height=0;for(const block of blocks){if(height+block.height>6200&&page.length){pages.push(page);page=[];height=0}page.push(block);height+=block.height}if(page.length)pages.push(page);
 for(let i=0;i<pages.length;i++){canvas.width=width;canvas.height=180+Math.ceil(pages[i].reduce((n,b)=>n+b.height,0));ctx.fillStyle='#faf9fc';ctx.fillRect(0,0,width,canvas.height);ctx.fillStyle='#887599';ctx.font='20px sans-serif';ctx.fillText(`haze flow · ${date}${pages.length>1?` · ${i+1}/${pages.length}`:''}`,pad,65);let y=130;for(const b of pages[i]){if(b.type==='photo'){const blob=await photoStore.get(b.ref.id);if(!blob)throw Error('내보낼 사진을 찾을 수 없어요.');const bitmap=await createImageBitmap(blob);ctx.drawImage(bitmap,pad,y,b.w,b.h);bitmap.close()}else{ctx.fillStyle=b.heading?'#6c587e':'#39313f';ctx.font=`${b.heading?'600':'400'} 24px sans-serif`;ctx.fillText(b.text,pad,y)}y+=b.height}const blob=await new Promise(resolve=>canvas.toBlob(resolve,'image/png'));if(!blob)throw Error('이미지를 만들지 못했어요.');if(!isCurrent())throw Error('계정이 바뀌어 내보내기를 중단했어요.');download(blob,`haze-flow-${date}${pages.length>1?'-'+(i+1):''}.png`,'image/png');}
}
async function importFile(file){if(!file)return;const importKey=key,store=photoStore;try{assertBackupIdle(accountLoading,'import');assertBackupFileSize(file.size);const payload=JSON.parse(await file.text()),incoming=validateBackup(payload),photos=decodePhotoBundle(payload.photoData,collectPhotoRefs(incoming));for(const [id,blob] of photos){const image=await createImageBitmap(blob),ref=collectPhotoRefs(incoming).find(p=>p.id===id);const valid=image.width===ref.width&&image.height===ref.height;image.close();if(!valid)throw Error('사진 크기 정보가 실제 파일과 일치하지 않아요.')}assertBackupOwner(importKey,key,'불러오기');await withImportedPhotos(store,photos,async keep=>{assertBackupOwner(importKey,key,'불러오기');await recordStorage.setItem(importKey+'-before-import',await recordStorage.read(importKey)||JSON.stringify(emptyState()));assertBackupOwner(importKey,key,'불러오기');const mode=resolveImportMode(recovery);if(mode==='restore'){await recordStorage.setItem(importKey,JSON.stringify(incoming));keep();assertBackupOwner(importKey,key,'불러오기');const outcome=importCommitOutcome({saved:true,mode});if(outcome.clearRecovery)recovery=null;data=incoming;account?.changed();await render();notify('백업에서 기록을 복원했어요.');$('#import-status').textContent=outcome.status}else{const saved=await commit(d=>Object.assign(d,mergeBackup(d,incoming)),{undo:true,message:'백업을 불러왔어요. 같은 기록은 현재 내용을 유지했어요.'});const outcome=importCommitOutcome({saved,mode});keep();$('#import-status').textContent=outcome.status}})}catch(error){$('#import-status').textContent='불러오기 실패: '+error.message+' 기존 기록은 변경하지 않았어요.'}finally{$('#import-file').value=''}}
recordStorage.subscribe(async changedKey=>{if(changedKey!==key)return;data=load();undoState=null;account?.changed();publishLiveActivity();await repaintWhenIdle()});
window.addEventListener('focus',async ()=>{if(!document.querySelector('dialog[open]')){data=load();if(!document.activeElement?.matches('input,textarea,select'))await repaintWhenIdle()}});
$('.brand').onclick=async e=>{e.preventDefault();view='day';date=todayKey();await render()};
render();
(import.meta.env.DEV?fetch('/api/ai-status'):Promise.resolve(null)).then(r=>r?.ok?r.json():null).then(async j=>{aiReady=!!j?.available;if(view==='diary'&&!document.activeElement?.matches('textarea'))await render()}).catch(()=>{});

async function updateVisibleClock(){if(document.hidden)return;if(view==='tasks'&&whiteboardMode&&whiteboardDate!==todayKey()){whiteboardDate=todayKey();await render()}const labels=[...document.querySelectorAll('[data-range-id]')];if(labels.length){const intervals=activityIntervals(data),logs=new Map(data.logs.map(l=>[l.id,l]));for(const el of labels){const l=logs.get(el.dataset.rangeId);if(l){const text=activityTimeLabel(l,intervals.get(l.id));if(el.textContent!==text)el.textContent=text}}}const now=timeNow(),input=$('#capture-time');if(input&&!drafts[date]?.manual&&document.activeElement!==input&&input.value!==now)input.value=now;const line=$('.agenda-now'),agenda=$('.agenda-timed');if(line&&agenda&&line.querySelector('time').textContent!==now){line.querySelector('time').textContent=now;const next=[...agenda.querySelectorAll('[data-agenda-time]')].find(el=>el.dataset.agendaTime>now);if(next)agenda.insertBefore(line,next);else agenda.append(line)}}
setInterval(updateVisibleClock,15000);document.addEventListener('visibilitychange',async ()=>{if(!document.hidden)await updateVisibleClock()});

function photoGallery(photos=[],target='',read=''){return `<div class="photo-gallery">${photos.map(p=>`<figure><button type="button" class="photo-open" data-act="photo-open" data-id="${esc(p.id)}" aria-label="${esc(p.name)} 크게 보기"><img class="photo-thumb" data-photo-id="${esc(p.id)}" alt="${esc(p.name)}" loading="lazy"></button>${target?`<button type="button" class="photo-remove" data-act="remove-photo" data-target="${target}" data-id="${esc(p.id)}" aria-label="사진 첨부 해제">×</button>`:''}${read?`<button type="button" class="photo-reread" data-act="read-saved-photo" data-id="${esc(p.id)}" data-target="${target}" data-read="${read}">다시 읽기</button>`:''}</figure>`).join('')}</div>`}
function photoStatusKey({photoKey=key,target,k=date,token=editorPhotoToken}){return [photoKey,target,target==='editor'?token:k].join('|')}
function setPhotoFeedback(context,text){photoFeedback.set(photoStatusKey(context),text);if(photoFeedback.size>100)photoFeedback.delete(photoFeedback.keys().next().value);if(context.photoKey!==key)return;if(context.target==='editor'&&context.token!==editorPhotoToken||context.target!=='editor'&&context.k!==date)return;const status=$('#photo-status-'+context.target);if(status)status.textContent=text;}
function photoField(target,photos,read=''){const label=['receipt','meal-receipt'].includes(read)?'영수증 사진':read==='body'?'인바디 결과지':'사진';return `<div class="photo-field" data-photo-target="${esc(target)}" ${['diary','body'].includes(target)?`data-original-photos="${esc(JSON.stringify(photos||[]))}"`:''}><div class="photo-choices"><span>${label}${read?' · 읽고 확인 후 적용':''}</span><div class="row-actions"><button type="button" class="small-button" data-act="choose-photo" data-target="${target}" data-read="${read}" data-source="camera">사진 촬영</button><button type="button" class="small-button" data-act="choose-photo" data-target="${target}" data-read="${read}" data-source="library">사진 보관함</button></div></div><small>최대 ${MAX_PHOTOS}장</small><p class="photo-status" id="photo-status-${target}" role="status" aria-live="polite">${esc(photoFeedback.get(photoStatusKey({target}))||'')}</p><div id="photo-gallery-${target}">${photoGallery(photos,target,read)}</div></div>`}
function paintedPhotoOriginal(target){
 const field=document.querySelector(`.photo-field[data-photo-target="${target}"]`);
 const raw=field?.getAttribute?.('data-original-photos');
 if(raw!=null)return JSON.parse(raw);
 return target==='diary'?(data.diary[date]?.photos||[]):target==='body'?(data.life[date]?.bodyPhotos||[]):[];
}

async function hydratePhotos(root=document){const store=photoStore,images=[...root.querySelectorAll('img[data-photo-id]')].filter(img=>!img.getAttribute('src'));let next=0;async function worker(){while(next<images.length){const img=images[next++];try{const url=await store.url(img.dataset.photoId);if(store!==photoStore||!img.isConnected)continue;if(url)img.src=url;else if(!img.hidden){img.hidden=true;const span=document.createElement('span');span.className='photo-missing';span.textContent='사진 파일을 찾을 수 없어요';img.parentElement.append(span)}}catch{if(store===photoStore&&img.isConnected)img.alt='사진을 읽지 못했어요.'}}}await Promise.all(Array.from({length:Math.min(4,images.length)},worker))}

async function refreshPhotoField(target){if(target==='capture')persistDrafts();const host=$('#photo-gallery-'+target);if(!host)return;const refs=target==='capture'?drafts[date]?.photos||[]:target==='diary'?data.diary[date]?.photos||[]:target==='body'?data.life[date]?.bodyPhotos||[]:editorPhotos;const field=host.closest('.photo-field');const read=field?.querySelector('[data-act=choose-photo]')?.dataset.read||'';if(field&&['diary','body'].includes(target))field.setAttribute('data-original-photos',JSON.stringify(refs||[]));host.innerHTML=photoGallery(refs,target,read);await hydratePhotos(host)}
async function rereadPhoto(id,target,mode){const context={photoKey:key,target,k:date,token:editorPhotoToken},slot=target==='editor'?context.token:date,busyKey=target+':'+slot;if(photoBusy.has(busyKey)){notify('사진을 읽고 있어요. 잠시 기다려주세요.');return}const ref=[...collectPhotoRefs(data),...editorPhotos,...(drafts[date]?.photos||[])].find(p=>p.id===id);if(!ref){notify('사진을 찾지 못했어요.');return}photoBusy.add(busyKey);setPhotoFeedback(context,'보관된 사진을 다시 읽고 있어요…');try{const blob=await photoStage(photoStore.get(id),'사진 저장소가 응답하지 않아요.',15000);if(!blob)throw Error('사진 파일이 없어요. 원본을 다시 선택해주세요.');if(key!==context.photoKey||date!==context.k||target==='editor'&&editorPhotoToken!==context.token)throw Error('화면이 바뀌어 사진 읽기를 중단했어요.');await scanAttachedPhoto({blob,previewBlob:blob,ref,mode,target,k:context.k,token:context.token,photoKey:context.photoKey});setPhotoFeedback(context,'사진은 추가하지 않고 다시 읽었어요. 확인한 값만 적용돼요.');}catch(error){setPhotoFeedback(context,error.message);notify(error.message)}finally{photoBusy.delete(busyKey);if(needsPaint)await repaintWhenIdle()}}
async function scanAttachedPhoto({blob,previewBlob,ref,mode,k,token,photoKey}){const receipt=mode!=='body',mapping=mode==='meal-receipt'?{date:'date',merchant:'mealMerchant',amount:'mealAmount',payment:'mealPayment'}:{},form=receipt?document.querySelector('#editor [data-form='+ (mode==='meal-receipt'?'log':'money')+']'):$('#body-form');if(!form)return;const existing=Object.fromEntries(new FormData(form));for(const [name,field]of Object.entries(mapping))existing[name]=existing[field]??'';if(!receipt)existing.date=k;const isCurrent=()=>key===photoKey&&(receipt?$('#editor').open&&editorPhotoToken===token:date===k&&view==='life');await readAndReviewPhoto({blob,previewBlob,mode,existing,date:k,isCurrent,onApply:async selected=>{
 const targetDate=selected.date||k;if(!isDate(targetDate)||targetDate>todayKey())throw Error('날짜는 오늘이나 지난 날짜로 정해주세요.');
 if(receipt){if(selected.amount&&(!Number.isSafeInteger(+selected.amount)||+selected.amount<=0||+selected.amount>1e12))throw Error('결제 금액을 확인해주세요.');for(const [name,value]of Object.entries(selected)){const input=form.querySelector('[name='+(mapping[name]||name)+']');if(input)input.value=value;}notify('읽은 값을 채웠어요. 확인 후 저장을 눌러주세요.');return}
 if(!bodyFields.some(name=>selected[name]!==undefined))throw Error('적용할 측정값을 하나 이상 선택해주세요. 읽지 못한 값은 직접 적을 수 있어요.');const measurements={};for(const name of bodyFields)if(selected[name]!==undefined){const n=Number(selected[name]);if(!Number.isFinite(n)||n<0||(name==='fatPercent'&&n>100))throw Error(bodyNames[name]+' 값을 확인해주세요.');measurements[name]=String(n)}
 const ok=await commit(d=>{const existing=d.life[targetDate]||{},photos=existing.bodyPhotos||[];const currentInputs=targetDate===k?Object.fromEntries(bodyFields.map(name=>[name,form.querySelector('[name='+name+']')?.value||''])):{};if(targetDate===k&&!form.checkValidity())throw Error('현재 입력한 측정값의 범위를 확인해주세요.');if(!photos.some(p=>p.id===ref.id)&&photos.length>=MAX_PHOTOS)throw Error('해당 날짜의 결과지 사진이 가득 찼어요.');d.life[targetDate]={...existing,...currentInputs,...measurements,bodyPhotos:photos.some(p=>p.id===ref.id)?photos:[...photos,ref]};if(targetDate!==k&&d.life[k])d.life[k].bodyPhotos=(d.life[k].bodyPhotos||[]).filter(p=>p.id!==ref.id);},{paint:false,undo:true});if(!ok)throw Error('측정값을 저장하지 못했어요.');date=targetDate;await render();notify('확인한 측정값과 사진을 저장했어요.',true);
 }});}
async function addPhotos(input,context={photoKey:key,target:input.dataset.photoInput,k:date,token:editorPhotoToken},files=[...input.files]){
 const {photoKey,target,k,token}=context;if(photoKey!==key){setPhotoFeedback(context,'계정이 바뀌어 사진 첨부를 중단했어요.');notify('계정이 바뀌어 사진 첨부를 중단했어요.');return}const store=photoStore,slot=target==='editor'?token:k,busyKey=target+':'+slot;if(!files.length){setPhotoFeedback(context,'사진 파일이 전달되지 않았어요. 사진 보관함에서 다시 선택해주세요.');return}if(photoBusy.has(busyKey)){setPhotoFeedback(context,'다른 사진을 처리하고 있어요. 완료된 뒤 다시 선택해주세요.');return}
 const refs=()=>target==='capture'?drafts[k]?.photos||[]:target==='diary'?data.diary[k]?.photos||[]:target==='body'?data.life[k]?.bodyPhotos||[]:editorPhotos;
 const setStatus=text=>setPhotoFeedback(context,text);
 if(refs().length+files.length>MAX_PHOTOS){setStatus(`사진은 기록 하나에 최대 ${MAX_PHOTOS}장까지 붙일 수 있어요.`);notify('사진은 기록 하나에 최대 '+MAX_PHOTOS+'장까지 붙일 수 있어요.');input.value='';return}
 photoBusy.add(busyKey);let saved=0,readPhoto=null;const errors=[];setStatus('③ 사진 파일을 확인하고 있어요…');
 try{for(const [index,file]of files.entries()){try{setStatus(`${index+1}/${files.length} 사진을 준비하고 있어요…`);const {blob,ref,ocrBlob}=await photoStage(preparePhoto(file,setStatus),'사진 파일을 읽는 시간이 길어졌어요. 사진 보관함에서 다시 선택해주세요.',90000);if(key!==photoKey)throw Error('계정이 바뀌어 사진 첨부를 중단했어요.');if(target==='editor'&&(token!==editorPhotoToken||!$('#editor').open))break;await photoStage(store.put(ref.id,blob),'사진 저장소가 응답하지 않아요. 다른 사진 한 장으로 다시 시도해주세요.',15000);
 if(target==='capture'){drafts[k]??={};drafts[k].photos=[...(drafts[k].photos||[]),ref];persistDrafts();}
 if(target==='diary'||target==='body'){const collection=target==='diary'?'diary':'life',field=target==='diary'?'photos':'bodyPhotos',openedPhotos=paintedPhotoOriginal(target);if(!await commit(d=>{assertSamePhotos(d[collection][k]?.[field]||[],openedPhotos);d[collection][k]={...d[collection][k],[field]:[...(d[collection][k]?.[field]||[]),ref]}},{paint:false}))throw Error('사진 기록을 저장하지 못했어요.');}
 if(target==='editor')editorPhotos=[...editorPhotos,ref];if(input.dataset.readPhoto)readPhoto={blob:ocrBlob||blob,previewBlob:blob,ref,mode:input.dataset.readPhoto};saved++;if(date===k&&key===photoKey)await refreshPhotoField(target);
 }catch(error){errors.push(`${file.name}: ${error.message}`);if(key!==photoKey)break;}}
 const message=errors.length?`${saved}장 첨부됨 · ${errors.join(' / ')}`:`${saved}장 ${['diary','body'].includes(target)?'저장됐어요.':'첨부됐어요. 활동을 저장하면 함께 보관돼요.'}`;setStatus(message);if(errors.length)notify(message);if(readPhoto&&key===photoKey)await scanAttachedPhoto({...readPhoto,target,k,token,photoKey});
 }finally{photoBusy.delete(busyKey);input.value='';if(needsPaint)await repaintWhenIdle();}
}

async function removePhoto(target,id){if(target==='capture'){drafts[date]??={};drafts[date].photos=(drafts[date].photos||[]).filter(p=>p.id!==id)}else if(target==='body'){const openedPhotos=paintedPhotoOriginal('body');await commit(d=>{if(!d.life[date])throw Error('삭제된 측정 기록이거나 찾을 수 없어요.');assertSamePhotos(d.life[date].bodyPhotos||[],openedPhotos);d.life[date].bodyPhotos=(d.life[date].bodyPhotos||[]).filter(p=>p.id!==id)},{paint:false,undo:true,message:'결과지 첨부를 해제했어요.'});}else if(target==='editor')editorPhotos=editorPhotos.filter(p=>p.id!==id);else{const openedPhotos=paintedPhotoOriginal('diary');await commit(d=>{if(!d.diary[date])throw Error('삭제된 일기이거나 찾을 수 없어요.');assertSamePhotos(d.diary[date].photos||[],openedPhotos);d.diary[date].photos=(d.diary[date].photos||[]).filter(p=>p.id!==id)},{paint:false,undo:true,message:'사진 첨부를 해제했어요.'});}await refreshPhotoField(target)}
async function openPhoto(id){const photoKey=key;try{const url=await photoStore.url(id);if(key!==photoKey)return;if(!url)throw Error('사진 파일을 찾을 수 없어요. 사진이 포함된 JSON 백업을 불러와주세요.');const ref=collectPhotoRefs(data).find(p=>p.id===id)||[...(drafts[date]?.photos||[]),...editorPhotos].find(p=>p.id===id);$('#photo-full').src=url;$('#photo-caption').textContent=ref?.name||'첨부 사진';$('#photo-download').dataset.id=id;$('#photo-viewer').showModal()}catch(error){notify(error.message)}}


async function repaintWhenIdle(){if([...document.querySelectorAll('#diary-form,#life-form')].some(form=>fieldAutosaves.get(form)?.unsaved)){needsPaint=true;return}if(photoPicker?.isOpen()||photoBusy.size){needsPaint=true;return}if(document.querySelector('dialog[open]')||document.activeElement?.matches('input,textarea,select')){needsPaint=true;return}needsPaint=false;await render()}
document.addEventListener('focusout',()=>{if(needsPaint)setTimeout(repaintWhenIdle,0)});
document.querySelectorAll('dialog').forEach(dialog=>dialog.addEventListener('close',async ()=>{if(needsPaint)await repaintWhenIdle()}));
async function switchAccount(userId){
 const nextKey=userId?guestKey+'-user-'+userId:guestKey;
  if(key!==nextKey){
  await watchGate.hold().result;
  persistDrafts();draftWarning=false;
  photoPicker?.cancel();
  for(const dialog of document.querySelectorAll('dialog[open]'))dialog.close();
  for(const k of Object.keys(drafts))delete drafts[k];editorPhotos=[];editorPhotoToken++;photoBusy.clear();
  tossPortfolio=null;tossError='';tossCheckedKey='';tossCacheAt=0;tossEligible=false;tossHistory=[];quoteRows=[];quoteError='';quoteLast=0;key=nextKey;photoStore.dispose();photoStore=makePhotoStore(key+'-photos');recovery=null;undoState=null;data=load();Object.assign(drafts,readDrafts());loadLiveWorkoutDone();
  theme=recordStorage.getItem(key+'-theme')==='dark'?'dark':'light';applyTheme();uiDesign=readUiDesign(recordStorage.getItem(key+'-ui-design'));applyUiDesign();toast.dismiss();await render();
 }
}
async function cloudContext(){const accountKey=key,store=photoStore,journal=await openSyncJournal({key:accountKey+'-sync',legacy:recordStorage});return {photoStore:store,storage:journal,refresh:()=>recordStorage.read(accountKey),read(){const raw=recordStorage.getItem(accountKey);return raw?validateBackup(JSON.parse(raw)):emptyState()},async write(state,before){const raw=await recordStorage.update(accountKey,existing=>{const current=existing?validateBackup(JSON.parse(existing)):emptyState();return JSON.stringify(before?mergeDuringSave(current,before,state):state)});if(key===accountKey){data=validateBackup(JSON.parse(raw));undoState=null;repaintWhenIdle()}}}}
function hasGuest(){try{const raw=recordStorage.getItem(guestKey);if(!raw)return false;const d=validateBackup(JSON.parse(raw));return !!(recordedDates(d).length||d.tasks.length||d.routineTemplates.length||d.favorites.length||Object.keys(d.weeklyReviews).length)}catch{return false}}
async function importGuest(){if(!account?.userId())return;const targetKey=key,targetStore=photoStore,source=validateBackup(JSON.parse(recordStorage.getItem(guestKey)||'null')),sourceStore=makePhotoStore(guestKey+'-photos'),photos=[];for(const ref of collectPhotoRefs(source)){const blob=await sourceStore.get(ref.id);if(!blob)throw Error('기기 기록에 없는 사진이 있어요. 사진이 포함된 JSON 백업을 불러와주세요.');photos.push([ref.id,blob])}if(key!==targetKey)throw Error('계정이 바뀌어 가져오기를 중단했어요.');await withImportedPhotos(targetStore,photos,async keep=>{if(key!==targetKey)throw Error('계정이 바뀌어 가져오기를 중단했어요.');if(!await commit(d=>Object.assign(d,mergeBackup(d,source)),{undo:true,message:'기기 기록을 내 계정에 복사했어요.'}))throw Error('기기 기록을 가져오지 못했어요.');keep()})}
async function bootAccount(){if(accountLoading)return;await watchGate.hold().result;accountLoading=true;const button=$('#account-button');button.disabled=true;button.textContent='로그인 확인 중';button.onclick=null;try{const {createAccount}=await import('./account.js');account=createAccount({config:cloudConfig(import.meta.env),sandbox,esc,switchAccount,getContext:cloudContext,importGuest,hasGuest,notify,onWatchSettled:()=>watchGate.release(data,preferredPrimaryId())});await account.start()}catch{notify('계정 연결을 확인하지 못했어요. 기기 기록은 그대로 남아 있어요.');if(!account){button.textContent='로그인 다시 확인';button.onclick=bootAccount}}finally{button.disabled=false;accountLoading=false;if(!watchGate.isReady())await watchGate.release(data,preferredPrimaryId())}}
const accountReady=bootAccount();
accountReady.then(()=>reminders.tick());setInterval(()=>reminders.tick(),15000);document.addEventListener('visibilitychange',()=>{if(!document.hidden){reminders.tick();deliverWatchRefresh();publishLocalReminders()}});
const localImportSeen=new Set();window.addEventListener('message',async event=>{const payload=localImportPayload(event,{opener:window.opener,enabled:params.get('import')==='local'});if(!payload||localImportSeen.has(payload.token))return;localImportSeen.add(payload.token);try{await accountReady;if(!account?.userId())throw Error('가져올 계정에 먼저 로그인해주세요. 로그인 후 전달 페이지에서 다시 보내주세요.');if(document.querySelector('dialog[open]'))throw Error('열린 창을 닫고 전달 페이지에서 다시 보내주세요.');if(payload.kind==='tax-payment'){view='income';await render();await taxPaymentFlow.openImport(payload.csv)}else if(payload.kind==='tax'){view='income';await render();await taxFlow.openImport(payload.csv)}else if(payload.kind==='income'){view='income';await render();await incomeFlow.openImport(payload.csv)}else{parseMoneyCSV(payload.csv,todayKey());view='money';await render();await moneyImportEditor();$('#money-csv').value=payload.csv;moneyImportPreview()}event.source.postMessage({type:'hazeflow-local-csv-received',token:payload.token},event.origin);notify('로컬 파일을 읽었어요. 계정과 중복 제외 건수를 확인한 뒤 가져오세요.')}catch(error){localImportSeen.delete(payload.token);notify(error.message)}});


document.addEventListener('toggle',e=>{const target=e.target;if(!target.matches?.('.activity-record-list'))return;activityListOpen=target.open;const label=target.querySelector('summary small');if(label)label.textContent=target.dataset.count+'건 · '+(target.open?'접기':'펼치기')},true);

document.addEventListener('change',async e=>{if(e.target.id!=='body-csv-file')return;try{const file=e.target.files[0];if(!file)return;if(file.size>500000)throw Error('500KB 이하 파일을 선택해주세요.');$('#body-csv').value=await file.text();bodyImportPreview()}catch(error){$('#form-error').textContent=error.message}});

document.addEventListener('change',async e=>{if(e.target.id==='money-scope-filter'){moneyScopeFilter=e.target.value;await render();return}if(e.target.id==='money-month'&&/^\d{4}-\d{2}$/.test(e.target.value)){const next=e.target.value+'-01';if(isDate(next)){date=next;await render()}}});

document.addEventListener('change',async e=>{if(e.target.id==='money-csv-file'){try{const f=e.target.files[0];if(!f)return;if(f.size>500000)throw Error('500KB 이하 파일을 선택해주세요.');$('#money-csv').value=await f.text();moneyImportPreview()}catch(error){$('#form-error').textContent=error.message}}if(e.target.name==='keepDuplicates'){try{moneyImportPreview()}catch{}}if(e.target.id==='bank-csv-file'){try{const f=e.target.files[0];if(!f)return;if(f.size>500000)throw Error('500KB 이하 파일을 선택해주세요.');const buf=new Uint8Array(await f.arrayBuffer());const decoded=decodeCsvBytes(buf);$('#bank-csv').value=decoded.text;bankCsvShowPreview();if(decoded.warnings.length)$('#form-error').textContent=decoded.warnings.join(' ')}catch(error){$('#bank-csv-preview').textContent='';$('#form-error').textContent=error.message}}});

photoPicker=createPhotoPicker({onStatus:setPhotoFeedback,onFiles:async (input,context,files)=>{await addPhotos(input,context,files).catch(error=>{setPhotoFeedback(context,'사진 첨부 중 오류: '+error.message);notify('사진을 첨부하지 못했어요. '+error.message)})},onSettled:()=>{if(needsPaint)setTimeout(repaintWhenIdle,0)}});

document.addEventListener('keydown',async e=>{
 if(e.key==='Enter'&&!e.repeat&&e.target?.matches?.('.workout-append-line')){
  e.preventDefault();
  const button=e.target.closest('[data-workout-append-source]')?.querySelector('[data-act=workout-append-line]');
  await appendWorkoutFromUi(button||e.target);
  return;
 }
 if(e.key==='Escape'&&view==='tasks'&&whiteboardMode&&!document.querySelector('dialog[open]')){whiteboardMode=false;await render()}
});

window.addEventListener('popstate',async ()=>{whiteboardMode=boardHashes.includes(location.hash);if(whiteboardMode){view='tasks';whiteboardScope=location.hash.endsWith('-all')?'all':'today'}else if(view==='tasks')whiteboardMode=false;await render()});

setInterval(async ()=>{if(view==='assets'&&!document.hidden)await refreshQuotes()},30000);

setupNative({onUrl:async url=>{await accountReady;await account?.handleAuthUrl(url)},onResume:()=>{account?.resume();deliverWatchRefresh();publishLocalReminders()},onPause:()=>account?.pause(),getBackState:()=>({dialogOpen:!!document.querySelector('dialog[open]'),whiteboard:view==='tasks'&&whiteboardMode,view}),async onBack(action){if(action==='close-dialog')document.querySelector('dialog[open]')?.close();else if(action==='leave-board'){whiteboardMode=false;await render()}else{view='day';await render()}},onError:()=>notify('앱 상태 연결을 확인하지 못했어요. 기록은 기기에 저장돼요.')});
publishLocalReminders();

installSelectUI();

setInterval(async ()=>{if(view==='assets'&&!document.hidden&&account?.userId()&&Date.now()-tossCacheAt>300000)await refreshToss()},30000);

document.addEventListener('keydown',async e=>{const muscleLog=e.target.closest?.('[data-muscle-log]');if(muscleLog&&!e.repeat&&['Enter',' '].includes(e.key)){e.preventDefault();await logEditor(muscleLog.dataset.muscleLog);return}const region=e.target.closest?.('[data-muscle]');if(region&&!e.repeat&&['Enter',' '].includes(e.key)){e.preventDefault();toggleMuscle(region.dataset.muscle);region.focus()}});

window.addEventListener('pagehide',persistDrafts);document.addEventListener('visibilitychange',()=>{if(document.hidden)persistDrafts()});

document.addEventListener('change',e=>incomeFlow.change(e));

document.addEventListener('change',e=>taxFlow.change(e));

document.addEventListener('change',e=>taxPaymentFlow.change(e));

installChartTooltips();
