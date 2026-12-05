"""Chạy acceptance StoreLocator hiện có; không chạy các demo defect thay acceptance."""
import importlib.util,json,os,sys,time
from pathlib import Path

root=Path(__file__).resolve().parents[1]
member=root/'Automation Testing Project - Group 15/22130100_LeQuangHuy'
file=member/'StoreLocator/test_store_locator.py'
out=Path(os.environ['GROUP15_RESULT_FILE']);shots=Path(os.environ['GROUP15_EVIDENCE_DIR'])/'screenshots'
shots.mkdir(parents=True,exist_ok=True);out.parent.mkdir(parents=True,exist_ok=True)
records=[];started=time.time();error=None;smoke=os.environ.get('GROUP15_SMOKE')=='1'
spec=importlib.util.spec_from_file_location('member_store_locator',file)
module=importlib.util.module_from_spec(spec);spec.loader.exec_module(module)
class StopSmoke(Exception):pass
class MissingLogin(Exception):pass
class WebsiteBlocked(Exception):pass

class Adapter(module.StoreLocatorTester):
    def _record(self,*args):
        record=super()._record(*args)
        record['screenshot']=str(shots/record['screenshot']) if record.get('screenshot') else None
        record['sourceReviewRequired']=True
        records.append(record);save()
        if smoke:raise StopSmoke()
        return record
    def _login_smember(self,page):
        if not self.phone or not self.pwd:raise MissingLogin('Chưa cấu hình CELLPHONES_PHONE/CELLPHONES_PASSWORD cho các case cần Smember.')
        return super()._login_smember(page)
    def _open_store_page(self,page,wait_ms=3500):
        status,errors,requests=super()._open_store_page(page,wait_ms)
        if status==403:
            Path(os.environ['GROUP15_BLOCK_FILE']).write_text(json.dumps({'reason':'HTTP403','source':'Python StoreLocator'}))
            raise WebsiteBlocked('HTTP403: không tiếp tục lượt nhóm.')
        return status,errors,requests

def save():
    out.write_text(json.dumps({'startedAt':started,'finishedAt':time.time(),'results':records,'moduleError':error,'durationMs':int((time.time()-started)*1000)},ensure_ascii=False,indent=2))

try:
    tester=Adapter(os.devnull,str(shots),str(out.parent/'native.json'))
    tester.phone=os.environ.get('CELLPHONES_PHONE','');tester.pwd=os.environ.get('CELLPHONES_PASSWORD','')
    tester.run_all()
except StopSmoke:pass
except Exception as exc:
    error=f'{type(exc).__name__}: {exc}'
    print(error,file=sys.stderr)
finally:save()
sys.exit(1 if error or any(r['status']!='PASS' for r in records) else 0)
