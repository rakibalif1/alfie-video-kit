# adds picture notes to the script lines: line number -> notes
import re
N={}
def b(i,s):N[i]=[x.strip() for x in s.strip().split('\n')]
b(1,'''@0 bg homeoffice
@January bg scr_jan1
@IT bg callcentre
@HR bg teamtalk
@Book-keepers bg calculator
@Gone bg emptychair
@0 sfx riser .4
@0 top r FROM 1 JANUARY 2027
@32 word 32 JOBS
@lose clear mid
@IT list IT SUPPORT@IT | HR OFFICERS@HR | BOOK-KEEPERS@Book-keepers
@Gone low r GONE''')
b(2,'''bg laptop_desk
@0 top n ALFIE, YESTERDAY
@IT tape APPLIED FOR IT SUPPORT
@0 act S jump''')
b(3,'''bg calendar_wall coder1 doctors3 office
@0 top n LISTS FROM BEFORE DECEMBER
@old word OLD
@here clear mid top
@here top s STILL WORKS IN 2027
@jobs list THE JOBS@jobs | THE REAL PAY@pay''')
b(4,'''@0 bg westminster
@government bg scr_register
@skilled bg london_night
@0 top s THE FREE GOVERNMENT LIST
@skilled word 122,000
@skilled low n EMPLOYERS WHO CAN SPONSOR''')
b(5,'''bg puzzled office homeoffice
@0 top n FIRST QUESTION
@degree list DEGREE LEVEL?@degree | MEDIUM SKILLED?@medium
@decides low r THE HOME OFFICE DECIDES''')
b(6,'''@0 bg gradcaps
@120 bg campus2
@Engineers bg siteplans
@programmers bg codescreen
@accountants bg calculator
@nurses bg nurses
@teachers bg classroom
@0 top s DEGREE LEVEL JOBS
@safe word SAFE
@120 clear mid
@120 mid s ABOUT 120 ON THE LIST
@Engineers clear mid
@Engineers list ENGINEERS@Engineers | PROGRAMMERS@programmers | ACCOUNTANTS@accountants | NURSES, TEACHERS@nurses''')
b(7,'''@0 bg toolkit
@short bg scr_joblist
@2026 bg jobcentre
@January bg scr_jan1
@0 top r MEDIUM SKILLED JOBS
@short clear mid
@2026 clear mid top
@2026 top n UNTIL THE END OF 2026
@52 word 52 JOBS
@January clear mid top
@January top r FROM JANUARY, ONLY 28''')
b(8,'''bg worriedman
@out word WHO IS OUT?''')
b(9,'''@0 bg callcentre2
@Payroll bg scr_jobout
@Marketing bg teamtalk2
@Lab bg lab
@Car bg mechanic
@Photographers bg phonecam
@dancers bg stage
@0 top r OFF THE LIST
@Marketing list MARKETING@Marketing | LAB TECHNICIANS@Lab | CAR MECHANICS@Car | PHOTOGRAPHERS@Photographers
@dancers clear mid
@dancers word DANCERS''')
b(10,'''bg stage
@Michael tape EVEN MICHAEL JACKSON?''')
b(11,'''bg stage
@0 act S moonwalk
@0 gag hat''')
b(12,'''@0 bg calendar13
@Chefs bg chefkitchen
@Shop bg shop
@Restaurant bg cafe
@care bg care
@sells bg coinstack
@walk bg handshake1
@0 top r CLOSED TO NEW PEOPLE
@2025 mid n SINCE JULY 2025
@Chefs clear mid
@Chefs list CHEFS@Chefs | SHOP MANAGERS@Shop | RESTAURANT MANAGERS@Restaurant | CARE, FROM ABROAD@care
@sells clear mid top
@sells top r SOMEBODY SELLS YOU ONE?
@walk word WALK AWAY''')
b(13,'''@0 bg signing
@certificate bg scr_cos
@old bg folders
@0 top s ONE EXCEPTION
@old mid s CERTIFICATE BEFORE 1 JANUARY
@old low n OLD RULES STILL COUNT''')
b(14,'''bg coins office contract calculator
@0 top n SKILLED WORKER PAY
@£41,700 price £41,700 | USUAL MINIMUM, A YEAR
@every clear mid low
@going mid n + THE JOB'S GOING RATE
@higher low r REACH THE HIGHER ONE''')
b(15,'''bg worried
@£41,700 word £41,700?''')
b(16,'''@0 bg lecture
@26 bg gradcrowd
@student bg library2
@graduate bg gowns
@drop bg teamcheer
@0 top s THE RULE FEW STUDENTS HEAR
@26 list UNDER 26@26 | STUDENT HERE@student | RECENT GRADUATE@graduate
@Then clear mid
@£33,400 price £33,400 | MINIMUM CAN DROP TO
@£33,400 money''')
b(17,'''@0 bg coder1
@£54,700 bg codescreen
@£38,300 bg scr_payrate
@less bg handshake
@0 top n A PROGRAMMER
@£54,700 mid r NORMAL £54,700
@£38,300 clear mid
@less clear mid top
@less top s LESS FOR THE EMPLOYER
@less word -£16,000
@tell low s SO TELL THEM!''')
b(18,'''bg hourglass clock_wall passports
@0 top r BE CAREFUL
@four word 4 YEARS MAX
@Graduate low n GRADUATE VISA TIME COUNTS TOO''')
b(19,'''bg arrivals homeoffice passports airport
@0 top n NOT ADVERTS
@Real word REAL VISAS
@Home clear mid top
@Home top s HOME OFFICE DATA
@abroad tape FROM ABROAD, ONE YEAR''')
b(20,'''bg boardlaptop dataroom server
@0 top s TOP 5
@five rank 5 | DATA ENGINEERS
@1,100 low n 1,133 VISAS
@Going clear mid low
@Going price £54,900 | GOING RATE''')
b(21,'''bg teamtalk interviewtwo sticky
@0 top s TOP 5
@four rank 4 | BUSINESS ANALYSTS
@1,700 low n 1,725 VISAS
@graduates clear mid low
@£35,000 price £35,140 | NEW GRADUATE RATE''')
b(22,'''bg coder1 codescreen hackathon
@0 top s TOP 5
@three rank 3 | PROGRAMMERS
@2,500 low n 2,486 VISAS''')
b(23,'''bg chartglow chartlaptop bank2 coinstack
@0 top s THE SURPRISE
@Financial rank 2 | FINANCIAL ANALYSTS
@2,600 low n 2,607 VISAS
@graduates clear mid low
@£33,400 price £33,400 | NEW GRADUATE RATE
@£33,400 money''')
b(24,'''bg hospital doctor1 doctor2
@0 top s NUMBER ONE
@Doctors rank 1 | DOCTORS
@3,000 low n 3,050 VISAS''')
b(25,'''bg rainnight
@Batman tape WHAT ABOUT BATMAN?''')
b(26,'''bg london_night
@0 gag bat''')
b(27,'''@0 bg toolkit
@graduates bg chartlaptop
@Going bg scr_jobcode
@new bg studentroom
@0 top s THE 28 JOBS LEFT
@data word DATA ANALYST
@Going clear mid
@£34,900 clear mid
@new clear mid
@£33,400 price £33,400 | NEW GRADUATE RATE''')
b(28,'''@0 bg blueprint
@wind bg windfarm
@CAD bg cadwork
@database bg server
@0 top s TECHNICAL JOBS
@Engineering list ENGINEERING TECHNICIAN@Engineering | WIND TURBINES@wind | CAD, DRAWING@CAD | DATABASE ADMIN@database''')
b(29,'''@0 bg cranebuild
@Electricians bg electrician
@plumbers bg taps
@carpenters bg carpenter
@bricklayers bg brickwall
@roofers bg rooftiles
@welders bg welder
@painters bg paintbrushes
@Not bg builder
@0 top s THE BUILDERS
@Electricians list ELECTRICIAN £38,800@Electricians | PLUMBER £38,100@plumbers | CARPENTER £33,400@carpenters | WELDER £34,900@welders
@Not clear mid
@Not word NOT LABOURERS''')
b(30,'''bg windowclimb
@Spider-Man tape SPIDER-MAN CAN APPLY''')
b(31,'''bg windowclimb
@0 gag web''')
b(32,'''bg cargoship
@0 top s HIGHEST ON THE SHORT LIST
@£58,300 price £58,300 | SHIP OFFICER
@£58,300 money''')
b(33,'''@0 bg contract
@partner bg airport
@ends bg calendar_wall
@0 top r READ THE SMALL PRINT
@partner mid r USUALLY NO PARTNER OR CHILDREN
@ends clear mid top
@ends top r THE LIST ENDS
@July word 31 JULY 2028''')
b(34,'''@0 bg laptop
@register bg scr_register
@counted bg office_night
@0 top s SEARCH FOR THIS
@counted clear mid top
@counted top n WE COUNTED ABOUT
@122,000 word 122,000
@Skilled low n SKILLED WORKER EMPLOYERS''')
b(35,'''@0 bg london_night
@outside bg takeoff
@Birmingham bg aston1
@Manchester bg manchester
@Glasgow bg strath2
@Bristol bg bristol1
@0 top n 35,000+ IN LONDON
@Birmingham list BIRMINGHAM@Birmingham | MANCHESTER@Manchester | GLASGOW@Glasgow | BRISTOL@Bristol
@Thousands low s THOUSANDS MORE''')
b(36,'''@0 bg office
@find bg jobsmile
@check bg scr_register
@0 top r ON THE LIST IS NOT HIRING
@can mid s IT MEANS THEY CAN SPONSOR
@find clear mid top
@find top s FIND THE JOB FIRST
@check clear mid''')
b(37,'''bg man_phone
@£9,000 price £9,000 | FOR A CERTIFICATE?''')
b(38,'''@0 bg handcuffs
@real bg scr_cos
@Never bg coins
@0 top r IT IS
@scam word A SCAM
@real clear mid top
@Never word NEVER BUY ONE''')
b(39,'''bg interviewtwo
@interview tape A JOB WITH NO INTERVIEW?''')
b(40,'''bg palace
@0 gag crown''')
b(41,'''@0 bg notebook
@code bg scr_jobcode
@Degree bg gradcaps
@0 top s STEP 1
@Degree clear mid
@Degree list DEGREE LEVEL?@Degree | ON THE SHORT LIST?@short''')
b(42,'''@0 bg calculator
@graduate bg scr_payrate
@Three bg scr_register
@apply bg typing
@0 top s STEP 2
@Two mid n CHECK THE PAY
@graduate clear mid
@Three top s STEP 3
@apply word THEN APPLY''')
b(43,'''bg typing2 contract headhands
@0 top s WRITE THIS SENTENCE
@may tape NEW ENTRANT SALARY RATE
@Many low n MANY MANAGERS DO NOT KNOW IT''')
b(44,'''bg jobsmile
@data word DATA ANALYST!
@0 act S jump''')
b(45,'''bg gradsunset phone_app
@0 top s A PLAN
@Send low n SEND THIS TO A FRIEND''')
b(46,'''bg london_night bigben_night
@0 top n UK STUDENT GUIDES
@Subscribe word SUBSCRIBE
@general clear mid
@general mid n NOT LEGAL ADVICE
@Always low s CHECK GOV.UK''')
L=[x for x in open('video.md').read().split('\n') if not x.startswith('  >')];o=[];i=0
for x in L:
  o.append(x)
  if re.match('(SAM|ALFIE):',x):
    i+=1;o+=['  > '+n for n in N[i]]
open('video.md','w').write('\n'.join(o));print(i,len(N))
import glob
P={p.split('/')[-1][:-4] for p in glob.glob('../studio_kit/photos/*.jpg')}
print('missing',{p for v in N.values() for n in v for p in re.sub(r'^@\S+ ','',n).split()[1:] if re.sub(r'^@\S+ ','',n).startswith('bg ') and p not in P})
