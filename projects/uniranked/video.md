# title: Top 10 UK Universities by REAL Pay (Oxford Is Not #1)
# ticker: OXFORD IS NOT NUMBER 1  ·  REAL GOVERNMENT PAY DATA  ·  TOP 10 + HIDDEN GEMS  ·  WHAT INTERNATIONAL STUDENTS EARN
# short: Oxford is NOT number 1
# chapters: Oxford is not number 1 | How we rank them | Numbers 10 to 6 | Numbers 5 and 4 | The top 3 | Hidden gems + the course secret | International student pay | 3 checks before you pay

## s1 mood=tense
SAM: [firm] Which UK university makes its graduates the most money? It is not Oxford. It is not Cambridge.
  > @0 bg grads
  > @graduates bg gradcrowd
  > @Oxford bg oxf1
  > @Cambridge bg camb1
  > @0 sfx riser .4
  > @0 top n WHO EARNS THE MOST?
  > @Oxford mid r NOT OXFORD
  > @Cambridge mid r NOT CAMBRIDGE
ALFIE: [surprised] What? My uncle said, Oxford or nothing!
  > bg oxf_shel
  > @0 top n ALFIE'S UNCLE SAYS
  > @Oxford tape OXFORD OR NOTHING
  > @0 act S jump
SAM: [excited] Oxford is only number four. And graduates of Aston, in Birmingham, earn more than graduates of famous Manchester.
  > @0 bg oxford2
  > @Aston bg aston1
  > @earn bg aston2
  > @famous bg manc1
  > @0 top n OXFORD IS ONLY
  > @four word NUMBER 4
  > @Aston clear mid top
  > @Aston top t ASTON BEATS MANCHESTER
  > @earn bars ASTON:40300 | MANCHESTER:38400
SAM: [clear] This is not my opinion. These are government numbers, from real tax records. So today, the top ten, the hidden gems, and what international students really earn.
  > bg treasury hmrc gradcaps lboro2 arrivals
  > @0 top n NOT MY OPINION
  > @tax tape REAL TAX RECORDS
  > @ten clear mid top
  > @ten word TOP 10
  > @hidden clear mid
  > @hidden mid t + HIDDEN GEMS
  > @international mid s + INTERNATIONAL PAY
  > @international money

## s2 mood=calm
SAM: [clear] Most famous rankings look at things like research and reputation. Today we look at one thing. Pay.
  > bg lab library_old coins
  > @0 top n FAMOUS RANKINGS LOOK AT
  > @research list RESEARCH@research | REPUTATION@reputation
  > @Today clear mid top
  > @Today top s WE LOOK AT ONE THING
  > @Pay word PAY
  > @Pay money
SAM: [clear] The government checked what graduates earned, five years after their degree. We rank the middle salary at each university. Half earn more. Half earn less. All before tax.
  > bg westminster calendar_wall office scr_sheet
  > @0 top n PAY AFTER
  > @five word 5 YEARS
  > @middle clear mid top
  > @middle top s THE MIDDLE GRADUATE
  > @Half list HALF EARN MORE | HALF EARN LESS
  > @before low r BEFORE TAX
SAM: [honest] Be careful. The university numbers follow UK students, on bachelor's degrees. Your course, your city and your grades matter too. International pay is coming, and it may surprise you.
  > bg lecture2 library london_night passports
  > @0 top r BE CAREFUL
  > @UK mid n UK STUDENTS, BACHELOR'S DEGREES
  > @course clear mid top
  > @course list YOUR COURSE@course | YOUR CITY@city | YOUR GRADES@grades
  > @International clear mid
  > @International tape INTERNATIONAL PAY: COMING UP
ALFIE: [thinking] So what is normal?
  > bg puzzled
  > @normal word NORMAL?
SAM: [clear] About £33,000 a year. Remember that number. Every university in our top ten beats it by more than £12,000.
  > bg calculator highst2 gowns
  > @0 top n NORMAL, AFTER 5 YEARS
  > @£33,000 price £33,300 | ALL FIRST DEGREES, ENGLAND
  > @Every clear mid low top
  > @Every top s THE TOP 10 EARN
  > @£12,000 word +£12,000

## s3 mood=steady
SAM: [excited] Let us go. Number ten is a tie. Durham, and Bristol. Both about £45,000.
  > bg durham1 bristol1 bristol2
  > @ten rank 10 | DURHAM + BRISTOL
  > @£45,000 price £45,400 | IT IS A TIE!
SAM: [clear] Number nine. King's College London. Nearly £46,000. It is right in the middle of the city.
  > bg kcl1 kcl2
  > @Number rank 9 | KING'S COLLEGE LONDON
  > @£46,000 price £45,800 | MIDDLE PAY, 5 YEARS ON
SAM: [clear] Number eight. Warwick. About £47,000. And it is not in Warwick. It is in Coventry.
  > bg campus warwick2
  > @Number rank 8 | WARWICK
  > @£47,000 price £47,200 | MIDDLE PAY, 5 YEARS ON
  > @not clear mid low
  > @Coventry tape IT IS IN COVENTRY!
ALFIE: [curious] So the name on the door is wrong?
  > bg lookright
  > @0 top n UNIVERSITY OF WARWICK
  > @wrong word WRONG?
SAM: [calm] Spider-Man is not a spider, Alfie. Nobody complains. [JOKE]
  > bg web
  > @0 top s SPIDER-MAN
  > @spider gag web
  > @Nobody tape STILL A GREAT NAME
SAM: [excited] Number seven is the one people forget. Bath. £49,000. A small, beautiful city. And it beats Warwick, King's, and Edinburgh.
  > bg bath2 edinburgh
  > @Number rank 7 | BATH
  > @£49,000 price £49,000 | THE ONE PEOPLE FORGET
  > @beats clear mid low
  > @beats list WARWICK=£47,200 | KING'S=£45,800 | EDINBURGH=£41,400
SAM: [clear] Number six. UCL, in London. Just over £50,000. Now we are close to the top.
  > bg ucl1 ucl_fair
  > @Number rank 6 | UCL, LONDON
  > @£50,000 price £50,100 | MIDDLE PAY, 5 YEARS ON
  > @Now clear mid low
  > @top word TOP 5 NEXT

## s4 mood=suspense
SAM: [firm] The top five. Number five is not a name you hear every day. St George's, in London. More than £50,000. It was a small medical school. Today it is part of City St George's.
  > bg gowns stgeorge lab ward2
  > @0 top s THE TOP 5
  > @Number clear top
  > @Number rank 5 | ST GEORGE'S, LONDON
  > @£50,000 price £50,500 | FUTURE DOCTORS
  > @Today clear mid low
  > @Today mid n NOW: CITY ST GEORGE'S
SAM: [excited] Number four. Oxford! About £52,000. More than 900 years of teaching. Fourth place.
  > bg oxf1 oxhs
  > @Number rank 4 | OXFORD
  > @£52,000 price £52,100 | MIDDLE PAY, 5 YEARS ON
  > @900 clear mid low
  > @900 mid n 900+ YEARS OF TEACHING
  > @Fourth word 4TH PLACE
ALFIE: [thinking] And where is Harry Potter's school?
  > bg oxf_hall
  > @0 top n ALFIE ASKS
  > @Harry word HOGWARTS?
SAM: [calm] Not on the list, Alfie. They pay in gold coins. [JOKE]
  > bg library_old
  > @0 top r NO TAX RECORDS
  > @gold tape PAID IN GOLD COINS
  > @gold gag coin
## s5 mood=suspense
SAM: [clear] Number three. Cambridge. It beats Oxford by only £200 a year.
  > bg camb1 camb2 camb3
  > @Number rank 3 | CAMBRIDGE
  > @beats price £52,300 | JUST £200 MORE THAN OXFORD
ALFIE: [excited] That is less than £4 a week!
  > bg coins
  > @0 top n THE BIG FIGHT:
  > @£4 price £4 | A WEEK
  > @£4 act S jump
SAM: [excited] Number two. Imperial College London. About £57,000. Science, engineering, medicine and business. All in one place.
  > bg imperial2 imperial1 lab hackathon
  > @Number rank 2 | IMPERIAL COLLEGE
  > @£57,000 price £57,100 | MIDDLE PAY, 5 YEARS ON
  > @Science clear mid low
  > @Science list SCIENCE@Science | ENGINEERING@engineering | MEDICINE@medicine | BUSINESS@business
SAM: [firm] And number one. The London School of Economics. Nearly £60,000. Just five years after a degree.
  > bg lse1 lse2
  > @0 sfx riser .5
  > @one rank 1 | LSE, LONDON
  > @£60,000 price £59,700 | NUMBER 1 FOR PAY
  > @£60,000 money
  > @£60,000 act A jump
ALFIE: [excited] Economics! I am good with money. I have £11!
  > bg bankcards
  > @0 top n ALFIE'S BANK
  > @£11 price £11 | ALL OF IT
SAM: [calm] Elon Musk is very worried, Alfie. [JOKE]
  > bg scr_dash
  > @0 top s ELON MUSK
  > @worried tape VERY WORRIED

## s6 mood=steady
SAM: [kind] Those places are hard to get into. So here are the hidden gems. Loughborough. Nearly £44,000. That is more than Edinburgh, and more than Manchester.
  > bg gowns lboro2 lboro1 manc1
  > @0 top r VERY HARD TO GET IN
  > @hidden clear top
  > @hidden word HIDDEN GEMS
  > @Loughborough clear mid
  > @Loughborough top s LOUGHBOROUGH
  > @£44,000 price £43,600 | HIDDEN GEM
  > @more clear mid low
  > @more list LOUGHBOROUGH=£43,600 | EDINBURGH=£41,400 | MANCHESTER=£38,400
ALFIE: [excited] It is famous for sport! I can run like Usain Bolt!
  > bg football
  > @0 top n FAMOUS FOR SPORT
  > @Usain word USAIN BOLT!
  > @run act S run
SAM: [calm] Alfie. You take the bus for one stop. [JOKE]
  > bg lbus
  > @0 top s ALFIE'S TRAINING
  > @bus tape THE BUS. FOR ONE STOP.
SAM: [clear] Aston, in Birmingham, and Surrey, near London. Both just over £40,000. Both beat Manchester, Leeds and Glasgow.
  > bg aston2 surrey1 surrey2
  > @Aston list ASTON=£40,300@Aston | SURREY=£40,100@Surrey
  > @Both top s TWO MORE GEMS
  > @beat clear mid
  > @beat list MANCHESTER=£38,400@Manchester | LEEDS=£39,200@Leeds | GLASGOW=£38,400@Glasgow
SAM: [clear] And Strathclyde, in Glasgow. London salaries push up the London universities. When the government adjusts for where people live, Strathclyde jumps into the top ten.
  > bg gradsunset london_night scr_dash strath2
  > @0 top s STRATHCLYDE, GLASGOW
  > @London mid n LONDON PAYS MORE
  > @adjusts clear mid
  > @adjusts mid n ADJUSTED FOR CITY PAY
  > @jumps word TOP 10!
SAM: [excited] But here is the real secret. The course can beat the university. The middle computing graduate from Aston earns nearly £59,000. The middle Oxford graduate, all courses together, earns £52,000.
  > bg library scr_code1 aston1 oxf_shel
  > @0 top r THE REAL SECRET
  > @course tape COURSE BEATS NAME
  > @computing clear mid top
  > @computing top t COMPUTING AT ASTON
  > @£59,000 price £58,600 | COMPUTING, ASTON | t
  > @Oxford clear mid low top
  > @Oxford bars ASTON COMPUTING:58600 | OXFORD, ALL COURSES:52100
SAM: [firm] And the same course can pay very differently. Business. At Bath, about £64,000. At some other places, less than £25,000. So never ask, which university? Ask, which course, at which university?
  > @0 bg lecture
  > @Bath bg bath2
  > @other bg classroom
  > @never bg library_old
  > @course/2 bg campus
  > @0 top n SAME COURSE: BUSINESS
  > @£64,000 list BATH=£64,400 | SOME OTHERS=UNDER £25,000
  > @never clear mid top
  > @never top r DO NOT ASK
  > @never mid r WHICH UNIVERSITY?
  > @course/2 clear mid top
  > @course/2 top t ASK THIS
  > @course/2 mid t WHICH COURSE, WHERE?

## s7 mood=suspense
SAM: [clear] Now, international students. These are students from outside Europe, mostly with a master's degree, who stayed and worked here. One year later, the middle pay is £28,500.
  > bg arrivals_t3 globe_af students_hull officeworker
  > @0 top s INTERNATIONAL STUDENTS
  > @master's mid n MOSTLY MASTER'S DEGREES
  > @One clear mid top
  > @One top n 1 YEAR LATER
  > @£28,500 price £28,500 | FROM OUTSIDE THE EU
SAM: [clear] By home country, it looks like this. Nigeria, £30,000. India, about £27,000. Pakistan, about £26,000. Bangladesh, about £24,000.
  > @0 bg redbus
  > @Nigeria bg flag_ng
  > @India bg flag_in
  > @Pakistan bg flag_pk
  > @Bangladesh bg flag_bd
  > @0 top n 1 YEAR LATER
  > @Nigeria list NIGERIA=£30,000 | INDIA=£27,100 | PAKISTAN=£26,400 | BANGLADESH=£24,200
ALFIE: [worried] That is lower than I hoped.
  > bg man_phone
  > @lower word LOWER?
SAM: [kind] It grows, Alfie. For an earlier group, five years later, the middle was £42,000. India, about £44,000. Nigeria, nearly £38,000. Pakistan, about £32,000. Bangladesh, £30,000.
  > bg jobsmile office tower bigben sunset
  > @0 top t IT GROWS!
  > @five top t 5 YEARS LATER
  > @£42,000 price £42,100 | ALL, FROM OUTSIDE THE EU | t
  > @India clear mid low
  > @India list INDIA=£43,900@India | NIGERIA=£37,700@Nigeria | PAKISTAN=£31,800@Pakistan | BANGLADESH=£30,000@Bangladesh
SAM: [honest] But be honest about this. Only about one in seven were still counted as working or studying here after five years. Many had gone home, or to another country.
  > bg ba_planes crowd suitcases takeoff
  > @0 top r THE HONEST PART
  > @one word 1 IN 7
  > @working low n STILL WORKING OR STUDYING HERE
  > @Many clear mid low
  > @Many mid n MANY LEFT THE UK
SAM: [excited] So which courses pay best? Maths, more than £70,000. An MBA, about £62,000. Economics, £57,000. Computing, £56,000. That is your target.
  > @0 bg gradcaps
  > @Maths bg scr_maths
  > @MBA bg canary
  > @Economics bg lse2
  > @Computing bg codelaptop
  > @0 top s BEST PAID AFTER 5 YEARS
  > @Maths list MATHS=£73,600@Maths | MBA=£61,900@MBA | ECONOMICS=£57,100@Economics | COMPUTING=£56,000@Computing
  > @target clear mid
  > @target word TARGET
  > @target money
SAM: [firm] Why does this matter? Your visa. A Skilled Worker visa usually needs £41,700. Many new graduates can use a lower limit, from £33,400. So £28,500 is not enough.
  > bg stamp homeoffice contract passports stamps_multi
  > @0 top r WHY IT MATTERS
  > @visa/1 word YOUR VISA
  > @Skilled clear mid top
  > @Skilled top n SKILLED WORKER VISA
  > @£41,700 list USUAL MINIMUM=£41,700 | MANY NEW GRADUATES=£33,400 | MIDDLE PAY, YEAR 1=£28,500
  > @not clear mid
  > @not tape NOT ENOUGH
SAM: [firm] And if you apply for a Graduate visa from the first of January 2027, you get 18 months, not two years. So plan your job before you arrive.
  > bg fireworks hourglass bigben_clock notebook signing
  > @0 top n GRADUATE VISA
  > @first mid r FROM 1 JANUARY 2027
  > @18 word 18 MONTHS
  > @two low n NOT 2 YEARS (PHD: 3 YEARS)
  > @plan clear mid low top
  > @plan mid t PLAN YOUR JOB EARLY

## s8 mood=warm
ALFIE: [excited] I chose my university already. The photo looked beautiful!
  > bg beach
  > @0 top n ALFIE'S RESEARCH
  > @photo tape NICE PHOTO
SAM: [calm] The photo of the Titanic looked beautiful too. [JOKE]
  > bg titanic
  > @0 top s ALSO A NICE PHOTO
  > @Titanic gag ship
SAM: [clear] Do three checks before you pay. One. Find your exact course on Discover Uni. It is the official website, and it is free. Two. Check the university is on the GOV.UK list of student sponsors. Three. Compare the fee with the pay.
  > @0 bg laptop_desk
  > @Discover bg scr_course
  > @free. bg library
  > @Two bg folders
  > @GOV.UK bg scr_sponsor
  > @Three/2 bg scr_feepay
  > @0 top s 3 CHECKS BEFORE YOU PAY
  > @One steps2 DISCOVER UNI: YOUR COURSE@Discover | GOV.UK: STUDENT SPONSOR LIST@list | FEE AGAINST PAY@Compare
SAM: [clear] Discover Uni is for bachelor's courses. For a master's, email the university. Ask one question. What jobs did last year's students get?
  > bg phone_laptop typing2 officeworker
  > @0 top n DISCOVER UNI = BACHELOR'S
  > @master's top s MASTER'S? SEND THIS EMAIL
  > @What mid t WHAT JOBS DID STUDENTS GET?
ALFIE: [excited] So I need the best course, not the biggest name!
  > bg oxf_shel
  > @best mid t THE BEST COURSE
  > @biggest low r NOT THE BIGGEST NAME
  > @best act S jump
SAM: [warm] Exactly. And the middle is not your limit. After five years, one in four of those MBA graduates earned more than £110,000. Somebody has to be that one. Why not you?
  > bg gradcaps teamcheer fireworks2 sunset
  > @0 top t THE MIDDLE IS NOT YOUR LIMIT
  > @MBA top n MBA: THE TOP 1 IN 4
  > @£110,000 price £110,000 | OR MORE, AFTER 5 YEARS | t
  > @£110,000 money
  > @Why clear mid low top
  > @Why word WHY NOT YOU?
SAM: [warm] Subscribe for more UK student guides. This is general information, not legal advice. Always check GOV.UK, or ask your university.
  > bg redbus lbus oxford2 oxhs bigben
  > @0 word SUBSCRIBE
  > @0 low s FOR MORE UK STUDENT GUIDES
  > @This top n GENERAL INFORMATION
  > @This mid r NOT LEGAL ADVICE
  > @This clear low
  > @Always low t CHECK GOV.UK OR YOUR UNIVERSITY
  > @0 act S wave
  > @0 act A wave
