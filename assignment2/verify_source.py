import csv, json, collections, pathlib, datetime
p=pathlib.Path(__file__).resolve().parent/'data/hour.csv'
raw=list(csv.DictReader(p.open()))
missing=sum(any(v is None or not v.strip() for v in x.values()) for x in raw)
r=[{k:(v if k=='dteday' else float(v) if k in ('temp','atemp','hum','windspeed') else int(v)) for k,v in x.items()} for x in raw]
bounds={'hr':(0,23),'season':(1,4),'weathersit':(1,4),'temp':(0,1),'hum':(0,1),'atemp':(0,1),'windspeed':(0,1),'yr':(0,1),'mnth':(1,12),'weekday':(0,6),'holiday':(0,1),'workingday':(0,1)}
invalid=sum(any(not a<=x[k]<=b for k,(a,b) in bounds.items()) or any(x[k]<0 for k in ('casual','registered','cnt')) for x in r)
for x in r: datetime.date.fromisoformat(x['dteday'])
def group(k):
    d=collections.defaultdict(list)
    for x in r: d[x[k]].append(x['cnt'])
    return [{'_id':k,'total_rentals':sum(v),'average_rentals':sum(v)/len(v),'total_records':len(v)} for k,v in d.items()]
result={'validation':{'records':len(r),'missing_or_blank_rows':missing,'duplicate_ID_groups':sum(v>1 for v in collections.Counter(x['instant'] for x in r).values()),'invalid_range_rows':invalid,'arithmetic_mismatches':sum(x['cnt']!=x['casual']+x['registered'] for x in r),'duplicate_date_hour_groups':sum(v>1 for v in collections.Counter((x['dteday'],x['hr']) for x in r).values())},'peak_hours':sorted(group('hr'),key=lambda x:-x['total_rentals'])[:5],'all_hours':sorted(group('hr'),key=lambda x:x['_id']),'weather':sorted(group('weathersit'),key=lambda x:-x['average_rentals']),'reconciliation':{'total_records':len(r),**{k:sum(x[f] for x in r) for k,f in [('total_rentals','cnt'),('casual_rentals','casual'),('registered_rentals','registered')]}}}
print(json.dumps(result,indent=2))
