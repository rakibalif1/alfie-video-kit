# title: Car Insurance UK on a Foreign Licence: How to Pay Less (2026)
# chapters: £1,234 or £595? | The 12-month rule | Ways 7 to 4 | Ways 3 and 2 | Number 1: the big one | Viral tricks tested | Your 3-step plan
# look: road
# cast: BEN=A bm_george | MAYA=S af_heart

## s1 mood=tense world=city sky=dawn
BEN: [firm] £1,234 for car insurance. Same age group, with a UK licence? £595.
  > @car bg redjeep
  > bg vauxfront
  > @UK bg lic_uk
  > @0 price £1,234 | FOREIGN LICENCE | r
  > @Same clear mid low
  > @Same top n SAME AGE GROUP
  > @£595 price £595 | UK LICENCE | t
MAYA: [surprised] Less than half? Ben, I have a foreign licence!
  > bg lic_no
  > @0 word HALF?!
  > @foreign low r FOREIGN LICENCE
BEN: [kind] I know, Maya. So get in. On this drive, you get seven legal ways to pay less, with real numbers. The biggest one is last.
  > bg seatbelt
  > @drive bg emptyroad
  > @biggest bg longroad
  > @seven word 7 WAYS
  > @legal top t ALL LEGAL
  > @real low n REAL NUMBERS
  > @biggest clear mid top low
  > @biggest mid s THE BIGGEST IS LAST
BEN: [firm] And we test the viral tricks. One of them is fraud. One can cost you the car.
  > bg phonecam
  > @cost bg carparkwoman
  > @0 top n VIRAL TRICKS
  > @fraud mid r ONE IS FRAUD
  > @cost low r ONE CAN COST YOU THE CAR
  > @0 world police

## s2 mood=calm world=suburb sky=day
BEN: [clear] First, the rule. On most foreign licences, you can drive here for 12 months. After you become a resident, that clock is running.
  > bg tudorhouse
  > @drive bg bluecar
  > @resident bg romanclock
  > @0 top n THE RULE
  > @12 word 12 MONTHS
  > @resident low r FROM WHEN YOU BECOME A RESIDENT
BEN: [clear] India, Pakistan, Bangladesh, Nigeria? After 12 months, you need a UK licence, with a theory test and a driving test.
  > @0 bg flag_in
  > @Pakistan bg flag_pk
  > @Bangladesh bg flag_bd
  > @Nigeria bg flag_ng
  > @need bg lic_prov
  > @theory bg theory_centre
  > @driving bg practical_centre
  > @0 top n YOUR LICENCE IS FROM:
  > @India word INDIA
  > @Pakistan word PAKISTAN
  > @Bangladesh word BANGLADESH
  > @Nigeria word NIGERIA
  > @After clear top mid
  > @12 top r AFTER 12 MONTHS
  > @theory list THEORY TEST@theory | DRIVING TEST@driving
BEN: [clear] Dubai, Canada, Australia, Hong Kong? You can swap it. No test. £43. And you have five years to do it.
  > @0 bg dubai_burj
  > @Canada bg sky_ca
  > @Australia bg sky_au
  > @Hong bg sky_hk
  > @No bg papersign
  > @five bg flipclock
  > @0 top n YOUR LICENCE IS FROM:
  > @Dubai word DUBAI
  > @Canada word CANADA
  > @Australia word AUSTRALIA
  > @Hong word HONG KONG
  > @swap clear mid top
  > @swap top t JUST SWAP IT
  > @No mid t NO TEST
  > @£43 price £43 | 5 YEARS TO SWAP
MAYA: [proud] Back home, I drove for five years! Zero accidents. One tree came very close.
  > bg karachi
  > @tree bg tree_hill
  > @five top n 5 YEARS OF DRIVING
  > @Zero mid t ZERO ACCIDENTS
  > @tree low s ONE TREE
  > @tree world tree
BEN: [calm] Trees do not come close. You did. [JOKE]
  > @You bg sunwood
  > bg treealone
  > @0 mid n TREES DO NOT MOVE
BEN: [firm] And never drive without insurance. You can get a fine of £300, and 6 points. And the police can take your car.
  > bg police_road
  > @take bg cargarage
  > @0 top r NO INSURANCE?
  > @£300 price £300 | FINE | r
  > @6 low r + 6 PENALTY POINTS
  > @take clear mid low
  > @take word CAR TAKEN
  > @0 world police

## s3 mood=steady world=motorway sky=day
BEN: [clear] Now, seven ways to pay less. Number seven. Never just accept the renewal price. Drivers who compared and switched saved £80 on average.
  > @accept bg redpen
  > @Drivers bg cafephone
  > bg curvetrails
  > @Number bg clipletter
  > @compared bg calclaptop
  > @0 word 7 WAYS
  > @Number clear mid
  > @Number rank 7 | DON'T ACCEPT THE RENEWAL
  > @compared low n COMPARE + SWITCH
  > @£80 clear low
  > @£80 price £80 | SAVED ON AVERAGE | t
BEN: [clear] Number six. Pay for the year, not the month. If the year costs £1,000, paying monthly can make it £1,140. The extra is interest.
  > @paying bg jb_phoneman
  > @month bg diaryglasses
  > @£1,000 bg pinktext
  > bg cal01
  > @£1,000 bg calcbook
  > @extra bg walletblack
  > @0 rank 6 | PAY YEARLY, NOT MONTHLY
  > @£1,000 bars YEARLY:1000 | MONTHLY:1140
  > @interest clear mid
  > @interest mid r £140 = INTEREST
BEN: [excited] Number five. Do not pick the smallest cover because it sounds cheap. Full cover can cost less. So always check both prices.
  > bg whitesuv
  > @Full bg washcar
  > @both bg imac
  > @0 rank 5 | CHECK FULL COVER
  > @smallest mid r SMALLEST = CHEAPEST?
  > @Full clear mid
  > @Full mid t FULL CAN COST LESS
  > @both low s CHECK BOTH PRICES
BEN: [clear] Number four. Bring your no-claims letter from home. Some UK insurers accept it. Ask your old insurer for a certificate, in English.
  > bg oldletters
  > @Some bg formfill
  > @Ask bg signpen
  > @0 rank 4 | YOUR NO-CLAIMS LETTER
  > @home mid n FROM BACK HOME
  > @Some mid t SOME UK INSURERS SAY YES
  > @Ask low s ASK FOR A CERTIFICATE
MAYA: [excited] My old insurer still sends me birthday messages!
  > bg womanphone
  > @birthday word HAPPY BIRTHDAY
BEN: [kind] Perfect. Reply to the next one. Say thank you, and ask for the letter.
  > bg pennote
  > @Reply top t REPLY!
  > @thank mid s THANK YOU...
  > @letter low t ...AND MY LETTER, PLEASE

## s4 mood=steady world=country sky=day
BEN: [excited] Now the bigger savings. Number three. Add a careful, experienced driver to your policy. A parent, or your partner. If they really will drive the car.
  > @experienced bg greendash
  > bg coastroad
  > @Number bg whiteseats
  > @parent bg couplelaugh
  > @If bg sundriver
  > @0 top s BIGGER SAVINGS
  > @Number clear top
  > @Number rank 3 | ADD A CAREFUL DRIVER
  > @parent mid n PARENT OR PARTNER
  > @If low r ONLY IF THEY REALLY DRIVE IT
BEN: [clear] One young driver told a UK money website, the price was £5,000. With mum and dad added, it was £1,900. That is one person, not a promise. But a quote is free.
  > @person bg manphone
  > bg lplate_smart
  > @mum bg oldcouple
  > @quote bg laptopthink
  > @0 top n ONE YOUNG DRIVER
  > @£5,000 price £5,000 | ALONE | r
  > @With clear mid low
  > @With top t WITH MUM + DAD ADDED
  > @£1,900 price £1,900 | ONE PERSON'S STORY | t
  > @quote clear top mid low
  > @quote mid s QUOTES ARE FREE
MAYA: [excited] Can I add my grandmother? She has never had an accident!
  > bg gran_smile
  > @0 top n ADD GRANDMA?
  > @never mid t ACCIDENTS: ZERO
BEN: [calm] She has never had a car. [JOKE]
  > bg horse_brown
  > @0 mid r CARS: ALSO ZERO
BEN: [excited] Number two. This one costs nothing. Buy it about 25 days before it starts. One study looked at hundreds of thousands of quotes. On the last day, £708. 25 days early, £374. That is £334 less.
  > @That bg coinstack3
  > bg phonecal
  > @study bg piechart
  > @On bg redclock
  > @25/2 bg bluealarm
  > @£334 bg trolley
  > @0 rank 2 | BUY IT 25 DAYS EARLY
  > @nothing mid t COSTS NOTHING
  > @25 word 25 DAYS
  > @hundreds low n 100,000s OF QUOTES
  > @On clear low
  > @On clear mid
  > @£708 bars LAST DAY:708 | 25 DAYS EARLY:374
  > @£334 clear mid
  > @£334 price £334 | LESS, ON AVERAGE | t
MAYA: [thinking] So I buy it today, and it starts in 25 days? What do I drive until then?
  > bg youngman
  > @0 top n BUY TODAY
  > @starts mid n STARTS IN 25 DAYS
  > @drive clear mid top
  > @drive mid s UNTIL THEN?
BEN: [calm] The bus. From a seat. At the back. [JOKE]
  > @back bg busdriver
  > bg citybus
  > @0 mid r THE BUS
  > @0 world bus

## s5 mood=suspense world=motorway sky=sunset
BEN: [excited] And number one. The biggest difference of all. The licence itself.
  > bg lic_de
  > @0 rank 1 | THE LICENCE ITSELF
  > @0 sfx riser .6
  > @biggest word THE BIGGEST
BEN: [honest] One big comparison site shared real prices, for drivers aged 17 to 24. These are the cheaper deals. Foreign licence, £1,234. UK automatic licence, £878. Full UK licence, £595.
  > @UK bg stickykeys
  > @Full bg snowtrees
  > bg deskboy
  > @drivers bg laptoptrio
  > @Foreign bg lic_at
  > @automatic bg bmwwheel
  > @Full bg redlamp
  > @0 clear rank
  > @0 top n REAL PRICES, 2026
  > @drivers mid n 17 TO 24 YEARS OLD
  > @cheaper low s THE CHEAPER DEALS
  > @Foreign clear low mid
  > @Foreign bars FOREIGN:1234 | UK AUTO:878 | FULL UK:595
  > @automatic top s AUTOMATIC: IN THE MIDDLE
  > @Full top t FULL UK LICENCE WINS
BEN: [honest] That is more than £600 less. It is not only the card. UK driving history helps too. But this is your target.
  > bg gherkin
  > @not bg mirrorroad
  > @target bg roadsit
  > @0 price £638 | LESS A YEAR | t
  > @not clear mid low
  > @not top n NOT ONLY THE CARD
  > @UK mid n UK HISTORY HELPS TOO
  > @target clear top mid
  > @target word YOUR TARGET
MAYA: [curious] And how much does the UK licence cost?
  > bg mugman
  > @much word HOW MUCH?
BEN: [clear] If you must take the tests, a provisional licence is £34. The theory test is £23. The driving test is £62. Total, £119, plus any lessons. You can take the test after 185 days here.
  > bg examwrite
  > @theory bg bookstack
  > @driving bg lplate_car
  > @Total bg calc6
  > @can bg tabletcal
  > @0 top n IF YOU MUST TAKE THE TESTS
  > @provisional list PROVISIONAL=£34 | THEORY TEST=£23 | DRIVING TEST=£62
  > @Total clear mid
  > @£119 price £119 | PLUS ANY LESSONS
  > @can clear mid low
  > @can top s YOU CAN TAKE THE TEST
  > @185 word 185 DAYS
BEN: [excited] And here is the part people miss. Pass in a manual car, not an automatic. In those same prices, that was almost £300 cheaper. And you can drive both.
  > bg learner_ford
  > @automatic bg neoncar
  > @both bg silvercab
  > @0 top s PEOPLE MISS THIS
  > @manual mid t PASS IN A MANUAL
  > @automatic low r NOT AN AUTOMATIC
  > @those clear low mid
  > @£300 price £282 | CHEAPER THAN AUTO-ONLY | t
  > @both clear mid low
  > @both word DRIVE BOTH
MAYA: [worried] But a manual car has three pedals. I only have two feet!
  > bg shoesfloor
  > @three mid n 3 PEDALS
  > @two low r 2 FEET
BEN: [calm] So does everybody. We hide it well. [JOKE]
  > @well bg loafers
  > bg armsopen
  > @0 mid t EVERYBODY HAS TWO

## s6 mood=suspense world=village sky=dusk
BEN: [firm] Now the viral tricks. Trick one. Put your dad as the main driver, but you drive every day. This is called fronting. It is fraud. Your insurance can be cancelled.
  > bg manphone3
  > @Put bg oldfather
  > @drive bg mirrordusk
  > @called bg wreck
  > @0 word VIRAL TRICKS
  > @Put clear mid
  > @Put top n DAD = MAIN DRIVER?
  > @called mid r FRONTING = FRAUD
  > @cancelled low r COVER CANCELLED
BEN: [firm] Trick two. Use a cheaper address, or a fake job. If you lie on purpose, the insurer can refuse every claim, and keep your money.
  > bg reddoor
  > @fake bg womandesk
  > @lie bg crash_school
  > @0 top n TRICK TWO
  > @cheaper mid n A CHEAPER ADDRESS?
  > @fake low s OR A FAKE JOB?
  > @lie clear mid low top
  > @lie top r LIE ON PURPOSE:
  > @refuse nolist REFUSE EVERY CLAIM@refuse | KEEP YOUR MONEY@keep
MAYA: [curious] My cousin lives in a village. 12 people, and one goose. Can I use his address?
  > bg starhouses
  > @goose bg goose_walk
  > @0 top n THE VILLAGE
  > @12 mid n 12 PEOPLE
  > @goose low s 1 GOOSE
  > @goose world goose
BEN: [calm] No. And the goose will talk. [JOKE]
  > bg goose_look
  > @0 low r NO
  > @goose low s THE GOOSE KNOWS
BEN: [clear] But a true job title is fine. The same person can be an illustrator, or an artist. Illustrator is often cheaper. Pick the best title that is really true.
  > bg calcpencils
  > @artist bg paintbrushes
  > @Pick bg notebookpen
  > @0 top t A TRUE JOB TITLE IS FINE
  > @illustrator list ILLUSTRATOR | ARTIST
  > @often low s OFTEN CHEAPER
  > @Pick clear mid low
  > @Pick mid r BUT IT MUST BE TRUE
BEN: [firm] Trick three. Cheap insurance on Instagram or WhatsApp. These sellers are called ghost brokers. In one survey, half of young drivers had bought insurance through social media or chat apps. Some of those policies are completely fake.
  > @WhatsApp bg womantext
  > bg cardman
  > @ghost bg airsilh
  > @half bg ldnstreet
  > @Some bg hairstress
  > @0 top n CHEAP COVER ON SOCIAL MEDIA?
  > @ghost word GHOST BROKERS
  > @half clear mid
  > @half mid s HALF OF YOUNG DRIVERS
  > @bought low n BOUGHT ON SOCIAL MEDIA
  > @fake clear mid low
  > @fake mid r SOME ARE FAKE
BEN: [clear] So before you pay, search the seller on the FCA Firm Checker. It is free.
  > bg cardlaptop
  > @FCA bg canary
  > @0 top n BEFORE YOU PAY
  > @FCA mid t FCA FIRM CHECKER
  > @free low s IT IS FREE
MAYA: [curious] My friend has insurance. Can I drive his car?
  > bg toycar
  > @0 top n FRIEND'S CAR?
  > @drive word CAN I DRIVE?
BEN: [firm] Only if the policy covers you. The car can be insured, and you can still be uninsured.
  > bg whitecar
  > @still bg police
  > @0 top r ONLY IF IT COVERS YOU
  > @car list CAR: INSURED@insured | YOU: MAYBE NOT@uninsured
BEN: [firm] And on a Student visa, be careful with delivery apps. If the work is self-employed, it is not allowed.
  > bg deliverer
  > @not bg stamp
  > @0 top n STUDENT VISA?
  > @delivery mid s DELIVERY APPS
  > @self-employed low r SELF-EMPLOYED: NOT ALLOWED

## s7 mood=warm world=city sky=night
BEN: [clear] Here is your plan. Number one. Today, check your 12 months on GOV.UK. Number two. 25 days before you need cover, compare at least two sites. Tell the truth on every question. Number three. Start your UK licence now, before the clock runs out.
  > @12 bg penwrite
  > @Today bg suitphone
  > @25 bg selfieph
  > @least bg womanlap3
  > bg openbook
  > @Today bg deskcal
  > @25 bg calcdesk
  > @truth bg greenmarker
  > @Start bg keysdoor
  > @before/2 bg bigben_clock
  > @0 top s YOUR PLAN
  > @Today steps2 CHECK YOUR 12 MONTHS@check | 25 DAYS EARLY, 2+ SITES@25 | START YOUR UK LICENCE@Start
  > @before/2 clear mid
  > @before/2 mid r BEFORE THE CLOCK RUNS OUT
MAYA: [excited] So I bring my letter, buy early, get my UK licence, pass in a manual, and smile at the trees!
  > @buy bg envcolour
  > @manual bg gearball
  > bg jumpman
  > @licence bg orangewin
  > @0 steps2 BRING MY LETTER@letter | BUY EARLY@early | UK LICENCE@licence | PASS IN A MANUAL@manual
  > @trees world tree
BEN: [warm] Exactly, Maya. From £1,234, towards £595. And the trees are safe. [JOKE]
  > bg towerdusk
  > @trees bg treeroad
  > @0 top t EXACTLY!
  > @£1,234 price £1,234 | | r
  > @£595 price £595 | YOUR TARGET | t
  > @trees clear mid low top
  > @trees mid t THE TREES ARE SAFE
BEN: [warm] Subscribe for more UK newcomer guides. This is general information, not financial or legal advice. Prices are different for everyone. Always check GOV.UK, and ask your insurer.
  > @not bg lampterrace
  > @Always bg duskroad
  > @ask bg nightfly
  > bg boxnight
  > @This bg westnight
  > @Prices bg ldntrails
  > @Always bg towerblue
  > @0 word SUBSCRIBE
  > @This clear mid
  > @This top n GENERAL INFORMATION
  > @This mid r NOT FINANCIAL OR LEGAL ADVICE
  > @Always low t CHECK GOV.UK + YOUR INSURER
