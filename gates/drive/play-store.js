'use strict';
// gates/drive/play-store.js - THE ANDROID APP'S AGE CODE, RUN FOR REAL AGAINST A STAND-IN FOR GOOGLE PLAY AND FOR THE BROWSER. [WB13, batch 18 #557 B5]
//
// Google's Android tools are not in this container, so android/app/src/main/java/app/twa/Age.java and LauncherActivity.java cannot be built here as an app. They are plain Java, and Java is here. This
// file writes small stand-ins for the classes they use, with the names, the return types and the constants of Google's own reference pages (developer.android.com/google/play/age-signals/reference,
// version 0.0.6, and developer.android.com/reference/androidx/browser/customtabs, both read 24 Dec 2026), compiles the two real files with them, and runs one start of the app for each case.
//
//   const S=require('./drive/play-store');  S.java()  -> null where there is no Java here (say so; it is no pass)
//   S.run([{id, on:1, features:[1], status:1, lower:13, upper:15, change:2, fail:'features'|'access'|'check', slow:1, loads:2, out:1}, ...]) -> {id: {asked:[...], bound, warm, from, sent:[{to, text}], store, log}}
//
// A CASE: on = the switch in android/switches.json; features = what getApplicableAgeFeatures answers (1 is MANDATORY_SHARING); status = AgeSignalsStatus (1 shared, 2 not shared, 3 verification required);
// lower, upper, change = the age signals (change: 1 approved, 2 pending, 3 declined); fail = the call that fails, as with no network; slow = Google Play answers after the page has loaded; loads = how often
// the page loads; out = the page on the screen is another website's when it loads.
const fs=require('fs'),path=require('path'),os=require('os'),cp=require('child_process');
const ROOT=path.join(__dirname,'..','..'),SRC=process.env.CT_ANDROID_SRC||path.join(ROOT,'android/app/src/main/java/app/twa');
const G='com.google.android.play.agesignals',M=G+'.model',X='androidx.browser.customtabs',H='com.google.androidbrowserhelper.trusted';
const pack=(name)=>name.slice(0,name.lastIndexOf('.'));
// name -> the body of its file; the package line is made from the name
const F={
 'android.content.Context':'public class Context{public Context getApplicationContext(){return app.twa.Run.APP;}public android.content.res.Resources getResources(){return new android.content.res.Resources();}public String getString(int id){return id==app.twa.R.string.hostName?"app.example":"?";}}',
 'android.content.res.Resources':'public class Resources{public boolean getBoolean(int id){return id==app.twa.R.bool.ageSignals&&app.twa.Run.on;}}',
 'android.content.ComponentName':'public class ComponentName{}',
 'android.content.pm.ActivityInfo':'public class ActivityInfo{public static final int SCREEN_ORIENTATION_UNSPECIFIED=-1;}',
 'android.app.Activity':'public class Activity extends android.content.Context{protected void onCreate(android.os.Bundle b){}public void setRequestedOrientation(int o){}}',
 'android.net.Uri':'public class Uri{final String s;Uri(String s){this.s=s;}public static Uri parse(String s){return new Uri(s);}public String toString(){return s;}}',
 'android.os.Bundle':'public class Bundle{}',
 'androidx.annotation.NonNull':'public @interface NonNull{}','androidx.annotation.Nullable':'public @interface Nullable{}',
 'com.google.android.gms.tasks.OnSuccessListener':'public interface OnSuccessListener<T>{void onSuccess(T t);}',
 'com.google.android.gms.tasks.Task':'public class Task<T>{public final T v;public final boolean ok;public Task(T v,boolean ok){this.v=v;this.ok=ok;}public Task<T> addOnSuccessListener(OnSuccessListener<? super T> l){if(ok)app.twa.Run.later(()->l.onSuccess(v));return this;}}',
 [M+'.AgeSignalsStatus']:'public @interface AgeSignalsStatus{int UNSPECIFIED=0,SHARED=1,NOT_SHARED=2,VERIFICATION_REQUIRED=3;}',
 [M+'.ApplicableAgeFeature']:'public @interface ApplicableAgeFeature{int MANDATORY_SHARING=1;}',
 [M+'.SignificantChangeStatus']:'public @interface SignificantChangeStatus{int UNSPECIFIED=0,APPROVED=1,PENDING=2,DECLINED=3;}',
 [G+'.ApplicableAgeFeaturesRequest']:'public class ApplicableAgeFeaturesRequest{public static class Builder{public ApplicableAgeFeaturesRequest build(){return new ApplicableAgeFeaturesRequest();}}public static Builder builder(){return new Builder();}}',
 [G+'.AgeSignalsRequest']:'public class AgeSignalsRequest{public static class Builder{public AgeSignalsRequest build(){return new AgeSignalsRequest();}}public static Builder builder(){return new Builder();}}',
 [G+'.AgeSignalsAccessRequest']:'public class AgeSignalsAccessRequest{public static class Builder{boolean a;public Builder setActivity(android.app.Activity x){a=x!=null;return this;}public AgeSignalsAccessRequest build(){if(!a)throw new IllegalStateException("no activity");return new AgeSignalsAccessRequest();}}public static Builder builder(){return new Builder();}}',
 [G+'.ApplicableAgeFeaturesResult']:'public abstract class ApplicableAgeFeaturesResult{public abstract java.util.Set<Integer> features();}',
 [G+'.AgeSignalsAccessResult']:'public abstract class AgeSignalsAccessResult{public abstract Integer ageSignalsStatus();}',
 [G+'.AgeSignalsResult']:'public abstract class AgeSignalsResult{public abstract Integer ageLower();public abstract Integer ageUpper();public abstract Integer significantChangeStatus();}',
 [G+'.AgeSignalsManager']:'import com.google.android.gms.tasks.Task;public interface AgeSignalsManager{Task<AgeSignalsResult> checkAgeSignals(AgeSignalsRequest r);Task<ApplicableAgeFeaturesResult> getApplicableAgeFeatures(ApplicableAgeFeaturesRequest r);Task<AgeSignalsAccessResult> requestAgeSignalsAccess(AgeSignalsAccessRequest r);}',
 [G+'.AgeSignalsManagerFactory']:'public class AgeSignalsManagerFactory{public static AgeSignalsManager create(android.content.Context c){return app.twa.Run.store();}}',
 [X+'.CustomTabsCallback']:'import android.os.Bundle;public class CustomTabsCallback{public static final int NAVIGATION_STARTED=1,NAVIGATION_FINISHED=2;public void onNavigationEvent(int e,Bundle b){}public void onMessageChannelReady(Bundle b){}}',
 [X+'.CustomTabsServiceConnection']:'public abstract class CustomTabsServiceConnection{public abstract void onCustomTabsServiceConnected(android.content.ComponentName n,CustomTabsClient c);public void onServiceDisconnected(android.content.ComponentName n){}}',
 // the browser: one session for each number; the channel needs a warm browser, a page that has loaded, and the page of the address it was asked for
 [X+'.CustomTabsSession']:'import android.net.Uri;import android.os.Bundle;public class CustomTabsSession{final int id;CustomTabsSession(int id){this.id=id;}boolean open;String to;public boolean requestPostMessageChannel(Uri from,Uri to,Bundle b){if(b==null)throw new NullPointerException();app.twa.Run.from=from.toString();this.to=to.toString();open=app.twa.Run.warm&&app.twa.Run.loaded&&app.twa.Run.launched==id&&this.to.equals(app.twa.Run.page);if(open)app.twa.Run.later(()->app.twa.Run.callbacks.get(id).onMessageChannelReady(null));return true;}public int postMessage(String m,Bundle b){if(open)app.twa.Run.sent.add(new String[]{to,m});return open?0:-1;}}',
 [X+'.CustomTabsClient']:'public class CustomTabsClient{public static boolean bindCustomTabsService(android.content.Context c,String p,CustomTabsServiceConnection x){if(c!=app.twa.Run.APP)throw new IllegalStateException("bound to a screen that goes away");app.twa.Run.bound++;app.twa.Run.later(()->x.onCustomTabsServiceConnected(new android.content.ComponentName(),new CustomTabsClient()));return true;}public boolean warmup(long f){app.twa.Run.warm=true;return true;}public CustomTabsSession newSession(CustomTabsCallback c,int id){app.twa.Run.callbacks.put(id,c);return new CustomTabsSession(id);}}',
 [H+'.QualityEnforcer']:'public class QualityEnforcer extends androidx.browser.customtabs.CustomTabsCallback{}',
 [H+'.TokenStore']:'public interface TokenStore{}',[H+'.SharedPreferencesTokenStore']:'public class SharedPreferencesTokenStore implements TokenStore{public SharedPreferencesTokenStore(android.content.Context c){}}',
 [H+'.TwaLauncher']:'public class TwaLauncher{final int id;public TwaLauncher(android.content.Context c){this(c,null,1,null);}public TwaLauncher(android.content.Context c,String p,Integer id,TokenStore t){this.id=id;}public String getProviderPackage(){return "browser.example";}public void launch(androidx.browser.customtabs.CustomTabsCallback c){app.twa.Run.launched=id;app.twa.Run.callbacks.put(id,c);}}',
 // what Google's own launcher does at a start, in its order: it makes the launcher, asks for the callback, opens the browser and goes away
 [H+'.LauncherActivity']:'public class LauncherActivity extends android.app.Activity{protected void onCreate(android.os.Bundle b){TwaLauncher l=createTwaLauncher();l.launch(getCustomTabsCallback());}protected TwaLauncher createTwaLauncher(){return new TwaLauncher(this);}protected androidx.browser.customtabs.CustomTabsCallback getCustomTabsCallback(){return new QualityEnforcer();}}',
 'app.twa.R':'public class R{public static class string{public static final int hostName=1;}public static class bool{public static final int ageSignals=2;}}',
 'app.twa.Run':`
import java.util.*;import com.google.android.gms.tasks.Task;import com.google.android.play.agesignals.*;import androidx.browser.customtabs.*;
public class Run{public static final android.content.Context APP=new android.content.Context();public static boolean on,warm,loaded;public static int bound,launched;public static String from,page;
  public static Map<Integer,CustomTabsCallback> callbacks=new HashMap<>();public static List<String[]> sent=new ArrayList<>();static List<String> asked=new ArrayList<>();static List<Runnable> todo=new ArrayList<>();
  static Map<String,String> c;static Integer num(String k){return c.containsKey(k)?Integer.valueOf(c.get(k)):null;}
  public static void later(Runnable r){todo.add(r);}static void work(){while(!todo.isEmpty())todo.remove(0).run();}
  static <T> Task<T> task(String what,T v){asked.add(what);return new Task<>(v,!what.equals(c.get("fail")));}
  public static AgeSignalsManager store(){return new AgeSignalsManager(){
    public Task<ApplicableAgeFeaturesResult> getApplicableAgeFeatures(ApplicableAgeFeaturesRequest r){Set<Integer> s=new HashSet<>();if(c.containsKey("features"))s.add(num("features"));return task("features",new ApplicableAgeFeaturesResult(){public Set<Integer> features(){return s;}});}
    public Task<AgeSignalsAccessResult> requestAgeSignalsAccess(AgeSignalsAccessRequest r){Integer v=num("status");return task("access",new AgeSignalsAccessResult(){public Integer ageSignalsStatus(){return v;}});}
    public Task<AgeSignalsResult> checkAgeSignals(AgeSignalsRequest r){Integer lo=num("lower"),up=num("upper"),ch=num("change");return task("check",new AgeSignalsResult(){public Integer ageLower(){return lo;}public Integer ageUpper(){return up;}public Integer significantChangeStatus(){return ch;}});}};}
  static void load(String p){loaded=false;page=p;CustomTabsCallback cb=callbacks.get(launched);cb.onNavigationEvent(CustomTabsCallback.NAVIGATION_STARTED,null);loaded=true;cb=callbacks.get(launched);cb.onNavigationEvent(CustomTabsCallback.NAVIGATION_FINISHED,null);}
  public static void main(String[] a)throws Exception{java.io.PrintStream out=System.out;java.io.ByteArrayOutputStream log=new java.io.ByteArrayOutputStream();System.setOut(new java.io.PrintStream(log));System.setErr(new java.io.PrintStream(log));
    for(String line:a){c=new HashMap<>();for(String kv:line.split(";")){int i=kv.indexOf('=');c.put(kv.substring(0,i),kv.substring(i+1));}
      java.lang.reflect.Field one=Age.class.getDeclaredField("one");one.setAccessible(true);one.set(null,null);log.reset();warm=loaded=false;bound=0;from=page=null;callbacks.clear();sent.clear();asked.clear();todo.clear();on=c.containsKey("on");
      class App extends LauncherActivity{void go(){onCreate(null);}}
      String site="https://app.example",other="https://other.example";int loads=c.containsKey("loads")?num("loads"):1,starts=c.containsKey("starts")?num("starts"):1;
      for(int s=0;s<starts;s++){new App().go();if(!c.containsKey("slow"))work();for(int i=0;i<loads;i++){load(c.containsKey("out")&&i==0?other:site);work();}}
      StringBuilder b=new StringBuilder("ROW\\t"+c.get("id")+"\\t"+String.join(",",asked)+"\\t"+bound+"\\t"+launched+"\\t"+from+"\\t"+log.size());for(String[] m:sent)b.append("\\t").append(m[0]).append("\\t").append(m[1]);out.println(b);}}}`,
};
function java(){try{cp.execFileSync('javac',['-version'],{stdio:'pipe'});return true;}catch(e){return null;}}
let built=null;
function build(){if(built)return built;const dir=fs.mkdtempSync(path.join(os.tmpdir(),'ct-age-')),files=[];
  for(const n in F){const f=path.join(dir,'src',n.replace(/\./g,'/')+'.java');fs.mkdirSync(path.dirname(f),{recursive:true});fs.writeFileSync(f,'package '+pack(n)+';\n'+F[n]+'\n');files.push(f);}
  for(const n of ['Age.java','LauncherActivity.java'])files.push(path.join(SRC,n));   // the real ones
  const r=cp.spawnSync('javac',['--release','8','-Xlint:-options','-nowarn','-d',path.join(dir,'out')].concat(files),{encoding:'utf8'});
  if(r.status!==0)throw new Error('Age.java and LauncherActivity.java do not compile:\n'+String(r.stderr).split('\n').filter(l=>!/^Picked up/.test(l)).slice(0,12).join('\n'));
  process.on('exit',()=>{try{fs.rmSync(dir,{recursive:true,force:true});}catch(e){}});return built=path.join(dir,'out');}
function run(cases){const out=build(),args=cases.map(c=>Object.keys(c).filter(k=>c[k]!==null&&c[k]!==undefined&&c[k]!==0).map(k=>k+'='+(Array.isArray(c[k])?c[k][0]:c[k])).filter(s=>!/=undefined$/.test(s)).join(';'));
  const r=cp.spawnSync('java',['-cp',out,'app.twa.Run'].concat(args),{encoding:'utf8'});if(r.status!==0)throw new Error('the run stopped: '+String(r.stderr).split('\n').filter(l=>!/^Picked up/.test(l)).slice(0,8).join(' | '));
  const got={};for(const l of r.stdout.split('\n').filter(x=>x.startsWith('ROW\t'))){const [,id,asked,bound,session,from,log,...m]=l.split('\t');const sent=[];for(let i=0;i<m.length;i+=2)sent.push({to:m[i],text:m[i+1]});got[id]={asked:asked?asked.split(','):[],bound:+bound,session:+session,from:from==='null'?null:from,log:+log,sent};}
  return got;}
module.exports={java,run,SRC};
if(require.main===module){console.log(JSON.stringify(run([{id:'teen',on:1,features:[1],status:1,lower:13,upper:15}]),null,1));}
