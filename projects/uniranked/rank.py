import csv
R=[r for r in csv.DictReader(open('prov/provider_data_by_sex.csv')) if r['tax_year']=='2023/2024' and r['sex']=='Total' and r['YAG']=='5']
print(len(R),{r['provider_type'] for r in R},{r['academic_year'] for r in R})
n=lambda x:int(x) if x.isdigit() else 0
A=[r for r in R if r['cah2_subject_name']=='Total' and r['provider_name']!='Total' and n(r['earnings_median'])]
A.sort(key=lambda r:-n(r['earnings_median']));print(len(A))
T=[r for r in A if n(r['grads_earnings_include'])>=200]
print('min200',len(T))
for i,r in enumerate(T[:45],1): print(i,r['provider_name'],r['earnings_median'],'adj',r['earnings_adjusted_median'],'n',r['grads_earnings_include'],r['provider_region_name'],'emp',r['sust_emp_fs_or_both'])
print('small top',[(r['provider_name'],r['earnings_median'],r['grads_earnings_include'],r['provider_type']) for r in A[:14]])
for i,r in enumerate(T,1):
    if any(k in r['provider_name'] for k in('Manchester','Leeds','Edinburgh','Glasgow','Liverpool','Cardiff','Newcastle','Sheffield','Nottingham','York','Exeter','Birmingham','Southampton','Belfast','Hertford','Coventry','Greenwich','East London','South Bank','Roehampton')) and i>45: print(i,r['provider_name'],r['earnings_median'],r['earnings_adjusted_median'])
for s in('Computing','Law','Business and management','Economics'):
    X=sorted([r for r in R if r['cah2_subject_name']==s and r['provider_name']!='Total' and n(r['grads_earnings_include'])>=30],key=lambda r:-n(r['earnings_median']))
    print('##',s,len(X),[(r['provider_name'],r['earnings_median'],r['grads_earnings_include']) for r in X[:12]],'LOW',[(r['earnings_median']) for r in X[-4:]])
