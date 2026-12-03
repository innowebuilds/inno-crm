<?php
declare(strict_types=1);
header('Content-Type: application/json; charset=utf-8');
header('Access-Control-Allow-Credentials: true');
header('Access-Control-Allow-Headers: Content-Type');
header('Access-Control-Allow-Methods: GET,POST,PUT,DELETE,OPTIONS');
if($_SERVER['REQUEST_METHOD']==='OPTIONS') exit;
$c=require __DIR__.'/../config/config.php';session_name($c['session_name']);session_start();
function db(){static $p;global $c;if(!$p){$p=new PDO("mysql:host={$c['db_host']};dbname={$c['db_name']};charset=utf8mb4",$c['db_user'],$c['db_pass'],[PDO::ATTR_ERRMODE=>PDO::ERRMODE_EXCEPTION,PDO::ATTR_DEFAULT_FETCH_MODE=>PDO::FETCH_ASSOC]);}return $p;}
function body(){return json_decode(file_get_contents('php://input'),true)?:$_POST;}
function out($d,$s=200){http_response_code($s);echo json_encode($d,JSON_PRETTY_PRINT|JSON_UNESCAPED_UNICODE);exit;}
function ok($d=[],$m='Success'){out(['success'=>true,'message'=>$m,'data'=>$d]);}
function fail($m,$s=400){out(['success'=>false,'message'=>$m],$s);}
function auth(){if(empty($_SESSION['user']))fail('Unauthenticated',401);return $_SESSION['user'];}
function route(){ $p=parse_url($_SERVER['REQUEST_URI'],PHP_URL_PATH);$p=preg_replace('#^.*/api/?#','',$p);$a=array_values(array_filter(explode('/',$p)));if(($a[0]??'')==='index.php')array_shift($a);return $a;}
function ins($t,$d){$k=array_keys($d);$q='INSERT INTO '.$t.' ('.implode(',',$k).') VALUES ('.implode(',',array_map(fn($x)=>':'.$x,$k)).')';$s=db()->prepare($q);$s->execute($d);return (int)db()->lastInsertId();}
function upd($t,$id,$d){$set=[];foreach($d as $k=>$v)$set[]="$k=:$k";$d['id']=$id;$s=db()->prepare('UPDATE '.$t.' SET '.implode(',',$set).' WHERE id=:id');$s->execute($d);}
$r=route();$res=$r[0]??'health';$id=isset($r[1])?(int)$r[1]:null;$m=$_SERVER['REQUEST_METHOD'];
if($res==='health')ok(['project'=>'IWB CRM','status'=>'ok']);
if($res==='login'&&$m==='POST'){$b=body();$s=db()->prepare('SELECT u.*,r.name role_name,r.slug role FROM users u JOIN roles r ON r.id=u.role_id WHERE u.email=? AND u.status="active" LIMIT 1');$s->execute([$b['email']??'']);$u=$s->fetch();if(!$u||!password_verify($b['password']??'',$u['password']))fail('Invalid credentials',401);$_SESSION['user']=['id'=>$u['id'],'name'=>$u['name'],'email'=>$u['email'],'role'=>$u['role'],'department'=>$u['department']];db()->prepare('UPDATE users SET last_login_at=NOW() WHERE id=?')->execute([$u['id']]);ok($_SESSION['user']);}
if($res==='logout'){session_destroy();ok();}
if($res==='me')ok(auth());
if($res==='dashboard'){auth();$q=['leads'=>'SELECT COUNT(*) FROM leads','projects'=>'SELECT COUNT(*) FROM projects WHERE stage NOT IN ("completed","cancelled")','agents'=>'SELECT COUNT(*) FROM users WHERE status="active"','revenue'=>'SELECT COALESCE(SUM(paid_amount),0) FROM invoices','outstanding'=>'SELECT COALESCE(SUM(total_amount-paid_amount),0) FROM invoices WHERE status IN ("sent","partial","overdue")'];$d=[];foreach($q as $k=>$sql)$d[$k]=db()->query($sql)->fetchColumn();$d['monthly']=db()->query('SELECT DATE_FORMAT(issue_date,"%b") month,SUM(total_amount) billed,SUM(paid_amount) paid FROM invoices GROUP BY YEAR(issue_date),MONTH(issue_date) ORDER BY YEAR(issue_date),MONTH(issue_date) DESC LIMIT 6')->fetchAll();ok($d);}
$map=['services'=>['services',['name','base_price','currency','delivery_days_min','delivery_days_max','payment_terms','deliverables','is_custom_price','status']], 'leads'=>['leads',['assigned_to','service_id','client_name','email','phone','country','website','business_industry','budget_min','budget_max','deadline','decision_maker','source','stage','priority','notes']], 'clients'=>['clients',['client_name','company_name','email','phone','country','website','business_industry','decision_maker','notes']], 'projects'=>['projects',['client_id','lead_id','service_id','project_name','platform','stage','assigned_web','assigned_content','start_date','deadline','progress','hosting_provider','domain_name','staging_url','live_url','notes']], 'invoices'=>['invoices',['client_id','project_id','invoice_number','total_amount','paid_amount','currency','payment_method','issue_date','due_date','status','notes']], 'installments'=>['installments',['invoice_id','installment_number','amount','due_date','paid_at','payment_method','status','reference_number','notes']]];
if($res==='users'){auth();if($m==='GET')ok(db()->query('SELECT u.id,u.name,u.email,u.phone,u.department,u.status,u.last_login_at,r.name role_name,r.slug role FROM users u JOIN roles r ON r.id=u.role_id ORDER BY u.id DESC')->fetchAll());if($m==='POST'){$b=body();if(empty($b['password']))fail('Password required',422);$n=ins('users',['role_id'=>(int)$b['role_id'],'name'=>$b['name'],'email'=>$b['email'],'phone'=>$b['phone']??null,'password'=>password_hash($b['password'],PASSWORD_DEFAULT),'department'=>$b['department']??'sales','status'=>$b['status']??'active']);ok(['id'=>$n],'Agent created');}}
if(isset($map[$res])){auth();[$t,$a]=$map[$res];if($m==='GET'){if($id){$s=db()->prepare("SELECT * FROM $t WHERE id=?");$s->execute([$id]);ok($s->fetch());}ok(db()->query("SELECT * FROM $t ORDER BY id DESC")->fetchAll());}if($m==='POST'){$b=body();$d=array_intersect_key($b,array_flip($a));ok(['id'=>ins($t,$d)],'Created');}if($id&&$m==='PUT'){$b=body();upd($t,$id,array_intersect_key($b,array_flip($a)));ok();}if($id&&$m==='DELETE'){db()->prepare("DELETE FROM $t WHERE id=?")->execute([$id]);ok();}}
if($res==='meta-webhook'){if($m==='GET'){$v=$_GET['hub_verify_token']??'';$ch=$_GET['hub_challenge']??'';$e=db()->query("SELECT setting_value FROM settings WHERE setting_key='meta_verify_token'")->fetchColumn();if(hash_equals((string)$e,(string)$v)){echo $ch;exit;}fail('Verification failed',403);} $p=json_decode(file_get_contents('php://input'),true)?:[];ins('webhook_logs',['source'=>'meta','external_id'=>null,'payload'=>json_encode($p),'processed'=>0]);ok();}
if($res==='google-webhook'&&$m==='POST'){$p=json_decode(file_get_contents('php://input'),true)?:[];$e=db()->query("SELECT setting_value FROM settings WHERE setting_key='google_webhook_key'")->fetchColumn();if(!hash_equals((string)$e,(string)($p['google_key']??'')))fail('Invalid Google key',403);ins('webhook_logs',['source'=>'google','external_id'=>(string)($p['lead_id']??''),'payload'=>json_encode($p),'processed'=>0]);$f=[];foreach(($p['user_column_data']??[])as$x)$f[$x['column_name']??$x['column_id']??'field']=$x['string_value']??'';if($f)ins('leads',['client_name'=>$f['Full Name']??$f['FULL_NAME']??'Google Lead','email'=>$f['Email']??$f['EMAIL']??null,'phone'=>$f['Phone Number']??$f['PHONE_NUMBER']??'Unknown','source'=>'google_ads','stage'=>'new','priority'=>'high','notes'=>'Imported from Google Ads']);ok();}
// Public endpoint: enquiry form on the IWB website (innowebuilds.github.io/iwb). Creates a lead with source "website".
if($res==='website-lead'&&$m==='POST'){
  $allowed=['https://innowebuilds.github.io'];$o=$_SERVER['HTTP_ORIGIN']??'';
  if($o!==''&&!in_array($o,$allowed,true))fail('Origin not allowed',403);
  if($o!=='')header('Access-Control-Allow-Origin: '.$o);
  $b=body();$v=fn($k,$n)=>mb_substr(trim((string)($b[$k]??'')),0,$n);
  if($v('_honey',50)!=='')ok([],'Received');
  $name=$v('name',150);$email=$v('email',191);$phone=$v('phone',50);$brief=$v('brief',4000);
  if($name===''||$phone==='')fail('Name and phone are required',422);
  if($email!==''&&!filter_var($email,FILTER_VALIDATE_EMAIL))$email='';
  $dup=db()->prepare("SELECT id FROM leads WHERE source='website' AND phone=? AND created_at>NOW()-INTERVAL 10 MINUTE LIMIT 1");$dup->execute([$phone]);
  if($dup->fetchColumn())ok([],'Received');
  $types=['informative'=>['Business website','Informative Website'],'ecommerce'=>['E-commerce store','E-commerce Website'],'portfolio'=>['Portfolio',null],'redesign'=>['Redesign of an existing site',null],'maintenance'=>['Website maintenance','Website Maintenance']];
  $type=$types[$v('websiteType',40)]??null;$sid=null;
  if($type&&$type[1]){$q=db()->prepare('SELECT id FROM services WHERE name=? LIMIT 1');$q->execute([$type[1]]);$sid=$q->fetchColumn()?:null;}
  $budget=$v('budget',60);$ranges=['Under $1,000'=>[null,1000],'$1,000 to $2,500'=>[1000,2500],'$2,500 to $5,000'=>[2500,5000],'$5,000+'=>[5000,null]];[$bmin,$bmax]=$ranges[$budget]??[null,null];
  $notes="Website enquiry form\nProject type: ".($type[0]??'Not given')."\nBudget: ".($budget!==''?$budget:'Not given')."\n\n".$brief;
  $id=ins('leads',['client_name'=>$name,'email'=>$email!==''?$email:null,'phone'=>$phone,'service_id'=>$sid,'budget_min'=>$bmin,'budget_max'=>$bmax,'source'=>'website','stage'=>'new','priority'=>'high','notes'=>$notes]);
  ok(['id'=>$id],'Received');
}
fail('Route not found',404);
