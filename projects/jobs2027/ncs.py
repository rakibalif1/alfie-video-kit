import subprocess,re,html,sys
from concurrent.futures import ThreadPoolExecutor as T
J='train-driver tram-driver rail-signaller railway-signaller signalling-technician police-officer insurance-underwriter underwriter train-conductor conductor crane-driver rail-track-maintenance-worker rail-track-maintenance-operative aircraft-mechanic airline-maintenance-engineer scaffolder health-and-safety-adviser firefighter lift-engineer electrical-engineering-technician engineering-maintenance-technician groundworker construction-labourer refrigeration-and-air-conditioning-installer telecoms-engineer network-engineer tv-or-film-producer stage-manager maintenance-fitter engineering-maintenance-fitter large-goods-vehicle-driver sales-representative civil-service-executive-officer road-worker estimator writer copywriter data-analyst data-analyst-statistician prison-officer database-administrator web-developer electrician air-traffic-controller software-developer business-development-manager wind-turbine-technician mechanical-engineering-technician train-guard rail-engineering-technician'.split()
def g(p):
    f=p+'.txt';t=subprocess.run(['curl','-s','-L','-m','30','-A','Mozilla/5.0','https://nationalcareers.service.gov.uk/job-profiles/'+p],capture_output=True,text=True).stdout
    t=re.sub(r'(?s)<(script|style).*?</\1>','',t);t=re.sub(r'\s+',' ',html.unescape(re.sub('<[^>]+>',' ',t)));open(f,'w').write(t)
    m=re.search(r'Average salary \(a year\) (.*?) Typical',t);r=re.search(r'You can get into this job through: (.*?)(University|College|Apprenticeship|Work|Direct|Volunteering|Specialist|Other) ',t)
    return p,(m[1] if m else '-'),(r[1][:230] if r else '-')
with T(5) as e:
    for x in e.map(g,J):print(*x,sep=' | ')
