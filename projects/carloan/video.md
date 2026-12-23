# title: PCP vs HP vs Lease vs Cash: 2 Trap You (UK 2026)
# ticker: FIVE ALFIES  ·  ONE £20,000 CAR  ·  CASH - LOAN - HP - PCP - LEASE  ·  WHO GOES HOME HAPPY?
# short: Five ways to pay for one car
# chapters: Five Alfies, one car | The 5 ways explained | Rounds 1 and 2: the real cost | Round 3: you leave the UK early | Round 4: who says yes to you? | The secret sixth Alfie | Which Alfie are you?

## s1 mood=tense
SAM: [firm] Five Alfies. One £20,000 car. Five ways to pay. In 18 months, all five leave the UK. One goes home with £11,000. Two get a bill.
  > @£20,000 bg hatch_uk
  > @0 bg dealer2
  > @Five/2 bg newcars
  > @months bg takeoff
  > @One/2 bg suitcasefeet
  > @Two bg scr_letter
  > @0 five CASH | LOAN | HP | PCP | LEASE
  > @0 top s 5 ALFIES. 1 CAR
  > @months clear top
  > @months top r ALL 5 LEAVE THE UK
  > @One/2 clear top mid
  > @£11,000 price £11,000 | ONE GOES HOME WITH THIS | t
  > @Two sfx riser .5
  > @Two clear mid low
  > @Two tape TWO GET A BILL
ALFIE: [alarmed] Wait. Which one am I?
  > bg passports
  > @0 word WHICH ONE?
  > @one act S jump
SAM: [excited] Let us find out. Cash, bank loan, HP, PCP and lease. Four rounds. And the winner of round two is in big trouble in round three.
  > @HP bg contract
  > @0 bg terraces_air
  > @Four bg clock_wall
  > @trouble bg hourglass
  > @0 five CASH=1@Cash | LOAN=2@bank | HP=3@HP | PCP=4@PCP | LEASE=5@lease
  > @Four clear mid
  > @Four word 4 ROUNDS
  > @winner clear mid
  > @winner mid t ROUND 2: THE WINNER
  > @trouble low r ROUND 3: BIG TROUBLE

## s2 mood=calm
SAM: [clear] First, meet them. Cash Alfie pays £20,000 today. No interest. The car is his.
  > @0 bg hatch_uk
  > @£20,000 bg coins
  > @car bg keyhand
  > @0 top n MEET THE FIVE
  > @Cash clear top
  > @Cash rank 1 | CASH ALFIE
  > @£20,000 price £20,000 | TODAY
  > @car clear mid low
  > @car mid t IT IS HIS CAR
SAM: [clear] The other four pay £2,000 today. Loan Alfie borrows the rest from a bank. £554 a month, for three years. And the car is his, from day one.
  > @0 bg walletcards
  > @Loan bg bank
  > @£554 bg scr_cal36
  > @car bg street
  > @0 price £2,000 | THE OTHER FOUR, TODAY
  > @Loan clear mid low
  > @Loan rank 2 | LOAN ALFIE
  > @£554 price £554 | A MONTH, 3 YEARS
  > @car clear mid low
  > @car mid t HIS FROM DAY ONE
ALFIE: [curious] And HP? Is that Harry Potter?
  > bg library_old
  > @0 top n HP = ?
  > @Harry word HARRY POTTER?
  > @Harry gag star
SAM: [calm] No magic, Alfie. Only monthly payments. [JOKE]
  > bg contract
  > @0 tape NO MAGIC
  > @monthly low n ONLY MONTHLY PAYMENTS
SAM: [clear] HP is hire purchase. The same £554 a month. But the finance company owns the car, until your last payment.
  > @0 bg wheel_jag
  > @finance bg bank2
  > @last bg calendar13
  > @0 rank 3 | HP = HIRE PURCHASE
  > @£554 price £554 | A MONTH, 3 YEARS
  > @finance clear mid low
  > @finance mid r NOT HIS CAR YET
  > @last low t HIS AT THE LAST PAYMENT
SAM: [clear] PCP Alfie pays only £353 a month. Why so cheap? Because a big bill waits at the end. £8,000, if he wants to keep the car.
  > @0 bg dealer2
  > @cheap bg piggybank
  > @big bg scr_letter
  > @keep bg lot1
  > @0 rank 4 | PCP ALFIE
  > @£353 price £353 | A MONTH
  > @Why clear mid low
  > @Why word WHY SO CHEAP?
  > @£8,000 clear mid
  > @£8,000 price £8,000 | THE LAST BILL | r
SAM: [clear] And Lease Alfie pays about £220 a month. But it is only renting. The car is never his.
  > @0 bg road_bridge
  > @renting bg signing
  > @never bg tow3
  > @0 rank 5 | LEASE ALFIE
  > @£220 price £220 | A MONTH
  > @renting clear mid low
  > @renting mid n IT IS RENTING
  > @never low r NEVER HIS CAR
ALFIE: [excited] £220? I want that one!
  > bg dealer
  > @0 price £220 | THE CHEAPEST MONTH!
  > @want act S jump

## s3 mood=steady
SAM: [firm] That is round one. The monthly price. Lease wins. And this is where most adverts stop.
  > @0 bg scr_apr
  > @monthly bg calculator
  > @adverts bg highst
  > @0 top s ROUND 1: THE MONTHLY PRICE
  > @monthly five CASH=£0 | LOAN=£554 | HP=£554 | PCP=£353 | LEASE=+£220@Lease
  > @adverts clear mid top
  > @adverts tape ADVERTS STOP HERE
SAM: [excited] Round two. Three years later, how much did each Alfie really spend? First, a secret. The AA says a new car loses about 60 percent in three years. So our car is now worth £8,000.
  > @secret bg bluedoor
  > @secret mid n A SECRET
  > @0 bg calendar_wall
  > @spend bg coins
  > @new bg newcars
  > @worth bg lot1
  > @0 top s ROUND 2: THE REAL COST
  > @Three word 3 YEARS LATER
  > @spend clear mid
  > @60 clear top
  > @60 bars NEW:20000 | AFTER 3 YEARS:8000
  > @worth top r £12,000 GONE
ALFIE: [surprised] So my car turns into a pumpkin, like Cinderella?
  > bg street
  > @0 top n MY CAR?!
  > @pumpkin gag pumpkin
  > @Cinderella tape CINDERELLA?
SAM: [calm] Yes. But slowly. And with insurance. [JOKE]
  > bg pumpkin_carriage
  > @0 top s A SLOW PUMPKIN
  > @0 gag pumpkin
  > @insurance tape WITH INSURANCE
SAM: [clear] So count what they paid, minus what the car is worth. Cash Alfie lost £12,000. Loan and HP, about £14,000. PCP, almost £15,000. And lease? Less than £10,000.
  > @Loan bg signing
  > @£14,000 bg office
  > @£15,000 bg debtword
  > @0 bg scr_total
  > @Cash bg oxford2
  > @PCP bg westminster
  > @lease bg tower
  > @0 top n PAID - CAR VALUE = COST
  > @count clear mid
  > @Cash five CASH=£12,000@£12,000 | LOAN=£13,945@£14,000 | HP=£13,945@£14,000 | PCP=£14,709@£15,000 | LEASE=+£9,700@£10,000
ALFIE: [proud] Lease wins again! Lease Alfie is a genius!
  > bg sportscar
  > @0 word GENIUS!
  > @wins act S spin
SAM: [honest] For a brand new car, kept for the full three years, a lease can be the cheapest. But he has no car at the end. And there is a limit on the miles.
  > @0 bg dashboard
  > @three bg scr_cal36
  > @no bg tow3
  > @limit bg odometer
  > @0 top t NEW CAR + FULL 3 YEARS
  > @cheapest mid s LEASE CAN WIN
  > @no clear mid
  > @no list NO CAR AT THE END | A LIMIT ON THE MILES
SAM: [clear] And why does PCP cost more than HP, at the same 7 percent? You pay the car back slowly. So you pay interest for longer on more money.
  > @7 bg calculator
  > @0 bg bank2
  > @slowly bg hourglass
  > @interest bg piggybank
  > @0 top n SAME CAR. SAME 7% APR
  > @cost clear mid
  > @cost bars HP TOTAL:21945 | PCP TOTAL:22709
  > @slowly clear top
  > @slowly top r SLOW PAYBACK = MORE INTEREST

## s4 mood=suspense
SAM: [firm] Round three. The one nobody tells newcomers. Month 18. Your visa ends, or your job ends. You must go home.
  > @0 bg arrivals2
  > @newcomers bg stamps_multi
  > @visa bg visa
  > @job bg office
  > @home bg suitcases
  > @0 top r ROUND 3: YOU LEAVE EARLY
  > @0 sfx riser .6
  > @18 word MONTH 18
  > @home clear mid
  > @home tape GO HOME
SAM: [clear] We estimate the car is worth £11,000 now. Cash Alfie sells it. He flies home with £11,000.
  > @0 bg hatch_uk
  > @sells bg carkeys
  > @flies bg takeoff
  > @0 top n MONTH 18, OUR ESTIMATE
  > @£11,000 price £11,000 | THE CAR TODAY
  > @Cash clear mid low
  > @Cash top n CASH ALFIE
  > @£11,000/2 price £11,000 | GOES HOME WITH HIM | t
  > @flies money
SAM: [clear] Loan Alfie sells it too. He pays back the bank, and keeps about £1,500.
  > @0 bg street
  > @bank bg bank
  > @keeps bg sunset
  > @0 top n LOAN ALFIE
  > @bank low n BANK GETS £9,457
  > @£1,500 clear low
  > @£1,500 price £1,543 | HE KEEPS THIS | t
SAM: [clear] HP Alfie must ask first, because the car is not his. He asks for a settlement figure, pays it, and keeps about the same. Or he uses the half rule. He has paid half, so he can hand back the car, and usually owe nothing.
  > @because low r NOT HIS YET
  > @because bg wheel_jag
  > @settlement clear low
  > @0 bg scr_letter2
  > @settlement bg contract
  > @half bg scr_letter
  > @hand bg tow3
  > @0 top n HP ALFIE
  > @settlement mid s SETTLEMENT FIGURE
  > @keeps low t KEEPS ABOUT £1,543
  > @half clear mid low
  > @half word THE HALF RULE
  > @owe clear mid
  > @owe price £0 | HAND IT BACK, OWE NOTHING | t
SAM: [firm] PCP Alfie owes more than the car is worth. To leave, he pays about £2,250. And if he uses the half rule, £3,000.
  > @0 bg dealer2
  > @leave bg calculator
  > @half bg headhands
  > @0 top n PCP ALFIE
  > @more bars OWES:13254 | CAR WORTH:11000
  > @leave clear mid
  > @£2,250 price £2,254 | A BILL TO LEAVE | r
  > @half clear mid low
  > @£3,000 price £3,000 | WITH THE HALF RULE | r
SAM: [firm] And our genius, Lease Alfie? There is no half rule for him. The fee is often half of the payments that are left. That is almost £2,000. Some companies want all of them.
  > @0 bg sportscar
  > @half bg signing
  > @fee bg scr_cal36
  > @£2,000 bg debtword
  > @Some bg office_night
  > @0 top n LEASE ALFIE
  > @no word NO HALF RULE
  > @fee clear mid
  > @fee mid n HALF OF WHAT IS LEFT
  > @£2,000 clear mid
  > @£2,000 price £1,980 | A BILL TO LEAVE | r
  > @Some clear low
  > @Some low r OR EVEN £3,960
ALFIE: [alarmed] But he was the genius!
  > bg worriedman
  > @0 word THE GENIUS?!
  > @0 act S jump
SAM: [calm] Even Iron Man has a bad day, Alfie. [JOKE]
  > @bad bg teamcheer
  > bg server
  > @0 tape IRON MAN HAS BAD DAYS TOO
  > @0 gag star
SAM: [firm] So remember this picture. If you are not sure you will stay, the cheap monthly price can be the expensive one.
  > @0 bg airport
  > @sure bg passports
  > @cheap bg scr_apr
  > @0 top r IF YOU LEAVE IN MONTH 18
  > @0 five CASH=+£11,000 | LOAN=+£1,543 | HP=+£1,543 | PCP=-£2,254 | LEASE=-£1,980
  > @cheap clear top
  > @cheap top s CHEAP MONTH, EXPENSIVE EXIT

## s5 mood=steady
SAM: [clear] Round four. Who says yes to you? You are new here, so your credit history is almost empty. That best rate in the advert may not be your rate.
  > @0 bg bank
  > @new bg arrivals
  > @credit bg creditword
  > @best bg scr_apr
  > @0 top s ROUND 4: WHO SAYS YES?
  > @credit mid r EMPTY CREDIT HISTORY
  > @best clear mid
  > @best tape THE ADVERT RATE?
  > @not low n MAYBE NOT YOUR RATE
SAM: [clear] A bank loan can be hard at first. HP can be easier, because the lender can take the car back. Always ask for a soft search. It does not hurt your credit score.
  > @0 bg canary
  > @HP bg wheel_jag
  > @take bg tow3
  > @soft bg laptop
  > @0 top n BANK LOAN: HARDER
  > @HP clear top
  > @HP top t HP: CAN BE EASIER
  > @soft word SOFT SEARCH
  > @not clear top
  > @not top t DOES NOT HURT YOUR SCORE
SAM: [excited] Here is a trick most newcomers miss. Are you from India, Pakistan, Bangladesh, Nigeria, or another Commonwealth country? If you live here on a visa, you can usually register to vote. And that can help your credit file.
  > @live low n LIVING HERE ON A VISA?
  > @visa bg visa
  > @register clear low
  > @0 bg crowd
  > @India bg flag_in
  > @Pakistan bg flag_pk
  > @Bangladesh bg flag_bd
  > @Nigeria bg flag_ng
  > @Commonwealth bg westminster
  > @register bg laptop_desk
  > @credit bg scr_score
  > @0 word FREE TRICK
  > @India clear mid
  > @Commonwealth mid n COMMONWEALTH?
  > @register clear mid
  > @register mid t REGISTER TO VOTE
  > @credit low s HELPS YOUR CREDIT FILE
ALFIE: [hopeful] Can King Charles lend me £20,000?
  > bg palace
  > @0 top n DEAR KING...
  > @£20,000 price £20,000 | PLEASE?
  > @King gag crown
SAM: [calm] His face is already on the money, Alfie. He has done enough. [JOKE]
  > @He bg treasury
  > bg coins
  > @0 tape HE HAS DONE ENOUGH
  > @0 gag crown
SAM: [kind] And many of you ask, is it halal? Cash has no interest. For the others, please ask a scholar you trust.
  > @0 bg phone_app
  > @Cash bg hatch_uk
  > @others bg library2
  > @0 top n IS IT HALAL?
  > @Cash clear top
  > @interest mid t CASH = NO INTEREST
  > @scholar low s ASK A SCHOLAR YOU TRUST

## s6 mood=suspense
SAM: [excited] Now, the secret. There is a sixth Alfie. You will never see him in an advert. He bought a used car for £5,000, with no loan.
  > @0 bg office_night
  > @sixth bg street
  > @advert bg highst2
  > @used bg lot1
  > @0 sfx riser .6
  > @0 top n THE SECRET
  > @sixth clear top
  > @sixth word ALFIE NUMBER 6
  > @used clear mid
  > @£5,000 price £5,000 | USED CAR, NO LOAN
SAM: [honest] Say it loses half its value in three years. That is £2,500. Not £14,000. He needs some money for repairs. But he can sell it any day, and go.
  > @£14,000 bg newcars
  > @0 bg calculator
  > @£2,500 bg coins
  > @repairs bg piggybank
  > @sell bg keyhand
  > @0 top n OUR EXAMPLE
  > @£2,500 bars USED, CASH:2500 | NEW, LOAN:13945
  > @repairs clear mid top
  > @repairs mid s KEEP MONEY FOR REPAIRS
  > @sell clear mid
  > @sell word SELL ANY DAY
ALFIE: [sceptical] But James Bond does not drive an old car.
  > bg oldyellow
  > @0 top n JAMES BOND?
  > @old low r AN OLD CAR...
  > @Bond gag car
SAM: [calm] James Bond does not pay for his own car, Alfie. [JOKE]
  > @own bg sportscar
  > bg tunnelcar
  > @0 tape SOMEBODY ELSE PAYS
  > @0 low n NOT JAMES BOND
SAM: [firm] But before you pay, do two checks. One. Look at the MOT history. It is free, on GOV.UK. Two. Get a car history check, for up to £20. It shows if the seller still owes money on the car.
  > @0 bg phone_laptop
  > @MOT bg mot
  > @GOV.UK bg laptop
  > @history/2 bg odometer
  > @seller bg dealer2
  > @0 top r 2 CHECKS BEFORE YOU PAY
  > @One steps2 MOT HISTORY: FREE@MOT | CAR HISTORY CHECK: £20@£20
  > @owes low r IS MONEY STILL OWED?
  > @0 act A point

## s7 mood=warm
SAM: [clear] So, which Alfie are you? Not sure you will stay? A used car, in cash. Staying, with good credit? A bank loan. Bank says no? HP. A brand new car, for the full contract? Lease. And PCP, only if you are ready for the last bill.
  > @cash bg coinstack
  > @Staying bg bank
  > @ready bg piggybank
  > @0 bg campus2
  > @used bg hatch_uk
  > @bank bg bank2
  > @HP bg wheel_jag
  > @new bg dashboard
  > @PCP bg scr_letter
  > @0 top s WHICH ALFIE ARE YOU?
  > @Not clear top
  > @Not list NOT SURE = USED, CASH@Not | GOOD CREDIT = BANK LOAN@credit | BANK SAYS NO = HP@says | NEW CAR = LEASE@brand | BIG LAST BILL = PCP@PCP
SAM: [firm] And before you sign anything, ask three questions. What is the total? Who owns the car? And what do I pay, if I leave early?
  > @0 bg contract
  > @total bg scr_total
  > @owns bg keyhand
  > @leave bg suitcasefeet
  > @0 top r ASK BEFORE YOU SIGN
  > @total steps2 WHAT IS THE TOTAL?@total | WHO OWNS THE CAR?@owns | WHAT IF I LEAVE EARLY?@And/2
ALFIE: [proud] I am Alfie number six! Used car, no loan, and I can go home happy!
  > bg road_fork suitcases
  > @0 word NUMBER 6!
  > @Used clear mid
  > @Used list USED CAR | NO LOAN
  > @home clear mid
  > @home tape HOME HAPPY!
  > @home money
  > @happy act S jump
SAM: [warm] Good choice, Alfie. And now you can choose too.
  > bg tower
  > @0 top t GOOD CHOICE!
  > @choose tape NOW YOU CHOOSE
  > @0 act A jump
SAM: [warm] Subscribe for more UK newcomer guides. This is general information, not financial advice. Our numbers are examples. Always read your own contract, and check GOV.UK.
  > @own bg signing
  > @check bg laptop
  > bg lbus oxford2 redbus london_night
  > @0 word SUBSCRIBE
  > @0 low s FOR MORE UK NEWCOMER GUIDES
  > @This clear low mid
  > @This top n GENERAL INFORMATION
  > @This mid r NOT FINANCIAL ADVICE
  > @examples clear mid
  > @examples mid n NUMBERS ARE EXAMPLES
  > @Always low t READ YOUR OWN CONTRACT
  > @0 act S wave
  > @0 act A wave
