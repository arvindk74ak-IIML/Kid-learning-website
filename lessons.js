// title | teaching note | example | multiple choice | correct first | blank | accepted answers | short | model | long | model
const subjects=['English','Hindi','Maths','EVS','ICT','Abacus'],icons=['📚','🪶','🔢','🌱','💻','🧮']
const units=[
`Naming words|A noun names a person, place, animal or thing. Special names start with capital letters.|Riya takes a bag to Jaipur. Riya is a person, the bag is a thing and Jaipur is a place.|Which word names a place?|park,soft,jump|Write the plural of book. Two ___.|books|Name two things in your school bag.|A pencil and a book.|Write three sentences about your school. Name a person and a place.|My school has a garden. Meera waters the plants. I help her every day.
Actions and describing words|Verbs tell us what someone does. Adjectives tell us more about a noun. Ask “What happens?” and “What kind?”|A tiny rabbit hops. Tiny describes the rabbit. Hops is the action.|Find the action in “Birds fly high.”|fly,Birds,high|Use run or runs. He ___ fast.|runs|Give two words to describe a mango.|Sweet and yellow.|Describe a pet in three sentences. Include two actions.|My puppy is brown. He runs to me. He wags his tail.
Read a story|Read slowly. Find who, where and what happened. Use the story to check your answer.|Tara found a wet kitten by the gate. She dried it with a towel. Who helped? Tara did.|Neel put a seed in a pot. Where was the seed?|In a pot,On a leaf,In a bag|Mina rode a red bike. The colour of the bike was ___.|red|Ravi was thirsty. He drank water. Why did he drink?|He was thirsty.|A bird dropped a twig. Mira put it near the nest. Write a three-sentence ending.|The bird picked up the twig. It finished its nest. Mira watched quietly.
Sentences and signs|Start with a capital letter. End a statement with a full stop and a question with a question mark. Use an before a vowel sound.|An ant walks on a leaf. Where is the ant?|Which is a question?|Are you ready?,I am ready.,We are here.|Use a or an. I ate ___ orange.|an|Put these words in order and add punctuation. play / we / outside|We play outside.|Write a two-line greeting to a friend and ask a question.|Hello, Sara! Will you come to my birthday party?`,
`स्वर और मात्राएँ|अ, आ, इ, ई स्वर हैं। व्यंजन में मात्रा लगाने पर उसकी आवाज़ बदलती है। छोटी इ की मात्रा पहले दिखती है पर बाद में बोली जाती है।|क + ि = कि। क + ी = की। दिन और दीप बोलकर अंतर सुनो।|किस शब्द में बड़ी ई की मात्रा है?|तीर,दिल,घर|क में आ की मात्रा लगाकर लिखो। ___|का|छोटी इ की मात्रा वाले दो शब्द लिखो।|दिन और तिल।|आ की मात्रा वाले तीन शब्द लिखो और हर शब्द से एक वाक्य बनाओ।|आम मीठा है। राम खेलता है। नाव चलती है।
नाम और काम|किसी व्यक्ति, जगह या वस्तु का नाम संज्ञा है। काम बताने वाले शब्द क्रिया कहलाते हैं।|रीना गाती है। रीना नाम है और गाती है काम बताता है।|कौन सा शब्द काम बताता है?|दौड़ना,घर,गेंद|एक लड़की और दो ___।|लड़कियाँ/लड़कियां|अपने घर की दो चीज़ों के नाम लिखो।|मेज़ और कुर्सी।|अपनी सुबह के बारे में तीन वाक्य लिखो।|मैं सुबह उठती हूँ। मैं दाँत साफ करती हूँ। फिर मैं नाश्ता करती हूँ।
विलोम और तुक|उलटे अर्थ वाले शब्द विलोम कहलाते हैं। जिन शब्दों के अंत की आवाज़ मिलती है उनकी तुक मिलती है।|दिन का विलोम रात है। रात और बात की तुक मिलती है।|बड़ा का विलोम क्या है?|छोटा,लंबा,मोटा|ऊपर का विलोम ___ है।|नीचे|खेल की तुक वाले दो शब्द लिखो।|रेल और मेल।|विलोम शब्दों के तीन जोड़े लिखो और एक जोड़े का वाक्य में प्रयोग करो।|दिन–रात, पास–दूर, कम–ज़्यादा। मेरा घर पास है और स्कूल दूर है।
कहानी पढ़ना|कहानी पढ़कर सोचो कि कौन था और उसने क्या किया। फिर घटनाओं को सही क्रम में सुनाओ।|सीमा ने बीज बोया। रोज़ पानी दिया। पौधा निकला। पहले बीज बोया गया था।|रवि ने लाल पतंग उड़ाई। पतंग कैसी थी?|लाल,नीली,हरी|मीना ने आम खाया। फल का नाम ___ था।|आम|चिड़िया ने घोंसला बनाया। किसने क्या बनाया?|चिड़िया ने घोंसला बनाया।|एक दिन बारिश हुई। आगे की कहानी तीन वाक्यों में लिखो।|मैंने छाता लिया। मैं बाहर गई। मैंने पानी में कागज़ की नाव चलाई।`,
`Tens and ones|Make bundles of ten. Count the bundles first, then the loose ones. Compare tens before ones.|46 is 4 tens and 6 ones. It is greater than 39 because 4 tens beat 3 tens.|Which number has 7 tens and 2 ones?|72,27,70|Write in digits. 5 tens and 8 ones = ___.|58|Split 64 into tens and ones.|6 tens and 4 ones.|Order 39, 93 and 34 from smallest to largest. Explain how.|34, 39, 93. The first two have 3 tens. 4 ones is less than 9 ones. 93 has 9 tens.
Adding and taking away|Add to join groups. Subtract to find what remains. Make a ten when adding across a bundle.|28 + 5 = 28 + 2 + 3 = 33. Check by taking 5 away from 33.|What is 47 − 6?|41,43,53|36 + 8 = ___|44|There are 25 birds. Seven fly away. How many remain?|25 − 7 = 18 birds.|A tray has 24 cups. Add 12 cups and take away 9. Show both steps.|24 + 12 = 36. Then 36 − 9 = 27 cups.
Shapes and patterns|Count straight sides and corners. A triangle has three of each. In a pattern, look for the part that repeats or the step that grows.|Square, circle, square, circle repeats two shapes. In 2, 4, 6 we add 2 each time.|Which shape has no corners?|Circle,Square,Triangle|5, 10, 15, ___, 25|20|Name two objects with a circular face.|A coin and a round clock.|Draw or describe a square and a rectangle that is not a square. How are they alike and different?|Both have four sides and four square corners. A square has four equal sides. My rectangle has two long and two short sides.
Time, money and measures|The short clock hand shows the hour. When the long hand points to 12 it is an exact hour. Count rupees by adding coin values. Measure length with equal units.|At 4 o’clock the short hand points to 4. Two ₹5 coins make ₹10. A pencil may be 12 cm long.|What measures length?|A ruler,A clock,A coin purse|How many rupees are ₹10 + ₹5 + ₹2? ___|17/₹17|What time is two hours after 3 o’clock?|5 o’clock.|You have ₹50. You buy a pen for ₹12 and a pad for ₹20. Show the cost and change.|₹12 + ₹20 = ₹32. ₹50 − ₹32 = ₹18 left.`,
`My body and habits|Eyes, ears, nose, tongue and skin help us explore. Match each sense to what you notice.|We hear a bell with our ears and feel a soft towel with our skin.|What helps us smell a rose?|Nose,Ears,Feet|We see with our ___.|eyes|Name two daily clean habits.|I brush my teeth and wash my hands.|Describe how you get ready for school in three steps.|I brush my teeth. I bathe and dress. I eat breakfast.
Plants and animals|Roots take in water. The stem supports the plant. Leaves use light to make food. Animals need food, water and a place to live.|A sparrow builds a nest. A fish lives in water. A mango tree gives fruit and shade.|Which part takes in water from soil?|Roots,Flower,Fruit|A baby dog is a ___.|puppy/pup|Give two things a plant needs to grow.|Water and sunlight.|Describe how to grow a bean plant and what you might see.|Put a bean in damp soil. Give it light and water. A shoot appears and leaves open.
Water and weather|Rain fills ponds and lakes. We use water for drinking, cooking and washing. Weather can change from morning to evening.|On rainy days we use umbrellas. On cold days we wear woollens.|What do we wear in winter for warmth?|Sweater,Rain boots,Sun hat|Water falls from clouds as ___.|rain|Name two uses of water at home.|Cooking and washing.|Describe three ways to save water at home.|Turn off the tap while brushing. Use a bucket for bathing. Tell an adult about leaks.
Home and neighbourhood|Families share work. Neighbours live nearby. Different people help our community. Roads, railways and waterways connect places.|A post office handles letters. A bus travels by road. A boat travels on water.|Who grows crops?|Farmer,Tailor,Driver|A train travels on railway ___.|tracks/lines/rails/track|Name two places near your home.|A park and a shop.|Name three community helpers and explain what each does.|A teacher helps us learn. A tailor stitches clothes. A farmer grows food.`,
`Computer parts|Input devices send information into a computer. Output devices show or play what comes out.|A microphone records your voice. Speakers play the recording.|Which part displays pictures?|Monitor,Mouse,Keyboard|We type letters using a ___.|keyboard|Name two output devices.|Monitor and speakers.|Describe how to type your name, see it and print it. Name the devices.|I type with a keyboard. I see my name on the monitor. I use a printer for a paper copy.
Mouse and keyboard|Move the mouse to move the pointer. Click to choose. Hold down the button and move to drag. Enter starts a new line in a text editor.|Type Good, tap the spacebar, then type day. Backspace removes the letter just before the cursor.|Which key adds a gap between words?|Spacebar,Enter,Shift|To start a new line in a text editor press ___.|enter/return|What does double-click mean?|Click the mouse button twice quickly.|Explain how to type two words on different lines and fix a typing error.|Type the first word. Press Enter and type the second. Use Backspace just after a wrong letter and type the right letter.
Drawing and files|Choose a brush for freehand lines or a shape tool for circles. Fill adds colour inside a closed shape. Save keeps your work in a file.|Draw a closed circle. Fill it yellow. Save your picture as Sun.|Which tool removes part of a drawing?|Eraser,Fill,Zoom|To keep a drawing for later choose ___.|save/save as|Why give a file a clear name?|So I can find it later.|Explain how you would draw a house and keep the picture.|Draw a rectangle and a triangle roof. Fill both shapes with colours. Save the file as My House.
Step by step|A computer follows instructions in order. A list of steps to do a job is called an algorithm. Look for mistakes by trying each step.|To draw a line, choose a pencil, press and drag, then release. Changing the order may change the result.|What is a list of steps to solve a problem called?|Algorithm,Screen,Speaker|A robot moves 2 squares forward then 1 more forward. Total squares = ___.|3/three|Why does the order of steps matter?|A later step may need the first step finished.|Write instructions for a robot to move two squares forward, turn right and move one square.|Move forward one square. Move forward one more. Turn right. Move forward one square.`,
`Counting beads|Use a place-value counting frame with ten beads per row. Count only beads moved to the left. Start with all beads on the right.|Slide four beads left on the ones row to show 4. Slide them back to reset.|How many ones beads show 6?|6,5,7|Three ones beads and one more make ___.|4/four|How do you show zero?|Slide all beads to the right.|Show 5, then 7, then zero. Describe the moves.|Slide five ones left. Move two more left. Slide all seven right.
Reading two rows|The top row counts tens. The lower row counts ones. Each top bead is worth ten lower beads.|Two tens beads and three ones beads show 20 + 3 = 23.|What do 4 tens and 1 one show?|41,14,5|6 tens and zero ones show ___.|60|How do you show 35?|3 tens beads and 5 ones beads left.|Compare 24 and 42 using the two rows.|24 has 2 tens and 4 ones. 42 has 4 tens and 2 ones. 42 is greater because it has more tens.
Adding beads|Slide more beads left to add. When ten ones have moved left, reset the ones and slide one more ten left.|For 8 + 4, add 2 to make ten. Trade for 1 ten and add the remaining 2 ones to get 12.|Start at 13 and add 5. What appears?|18,17,8|9 + 3 = ___|12|What can replace ten ones beads?|One tens bead.|Describe the bead moves for 27 + 5.|Add 3 ones to make ten ones. Trade them for one ten. Add 2 ones. The frame shows 32.
Taking beads away|Move beads right to subtract. If there are too few ones, exchange one ten for ten ones. You can also subtract in parts.|For 12 − 5, take away 2 to reach 10. Exchange the ten for 10 ones and take away 3 more to get 7.|Show 26 and remove 4 ones. What remains?|22,30,24|18 − 6 = ___|12|From 45 remove two tens. What remains?|2 tens and 5 ones, or 25.|Show how to solve 32 − 6 in parts.|Remove 2 to get 30. Exchange one ten for ten ones. Remove 4 more. Two tens and six ones remain, making 26.`
].map(block=>block.split('\n').map(row=>row.split('|')))
// Additional revision items, one set per subject
const extra=[
`Which word names a person?|teacher,slow,green
Choose the opposite of cold.|hot,ice,wet
Which word rhymes with tree?|bee,car,top
Which is a special name?|Delhi,city,road
Which word describes the ball in “a round ball”?|round,ball,a
Which word can replace “Anu and I”?|We,She,It
One box, two ___.|boxes
Choose is or are. They ___ happy.|are
The opposite of night is ___.|day
Use a or an. ___ elephant is big.|an
I ___ a child. (am/is)|am
Write the past form of play. Yesterday I ___ outside.|played
Write two words that rhyme with cat.|Hat and mat.
Write a question starting with Where.|Where is my bag?
Use the word happy in a sentence.|I am happy today.
Write two actions you do at school.|I read and write.
Write three sentences about your favourite fruit.|I like bananas. They are yellow. I take one to school.
Describe a rainy day in three sentences.|Dark clouds cover the sky. Rain falls on the roof. I float a paper boat.`,
`कौन सा शब्द फल का नाम है?|केला,मेज़,घर
सूरज कब निकलता है?|सुबह,रात,आधी रात
किस शब्द में उ की मात्रा है?|पुल,फूल,ताल
कौन सा शब्द रंग है?|नीला,नदी,बकरी
किसकी तुक पानी से मिलती है?|रानी,दाल,खेल
कौन सा शब्द पक्षी का नाम है?|तोता,बिल्ली,हाथी
दिन का विलोम ___ है।|रात
एक किताब, कई ___।|किताबें
क में ऊ की मात्रा लगाओ। ___|कू
गरम का विलोम ___ है।|ठंडा/ठण्डा
स से शुरू होने वाला फल चुनो और लिखो। (सेब या आम) ___|सेब
मैं स्कूल जाता ___। (हूँ या है)|हूँ/हूं
दो फूलों के नाम लिखो।|गुलाब और कमल।
जल का दूसरा नाम लिखो।|पानी।
मेरा शब्द से एक वाक्य बनाओ।|मेरा घर बड़ा है।
दो जानवरों के नाम लिखो।|शेर और गाय।
अपने मित्र के बारे में तीन वाक्य लिखो।|मेरी मित्र का नाम मीना है। वह गाती है। हम साथ खेलते हैं।
बगीचे के बारे में तीन वाक्य लिखो।|बगीचा हरा है। वहाँ फूल हैं। तितलियाँ उड़ती हैं।`,
`What comes just before 80?|79,81,70
Which is greatest?|86,68,66
How many corners has a square?|4,3,6
Which is equal to ₹20?|Two ₹10 notes,Two ₹5 coins,Three ₹2 coins
How many days make a week?|7,5,10
What is double 9?|18,11,19
10, 20, 30, ___|40
72 − 9 = ___|63
16 + 16 = ___|32
Write the number after 99. ___|100
How many sides does a triangle have? ___|3/three
Two groups of 4 make ___.|8/eight
Share 12 sweets equally between two children. How many each?|6 sweets each.
Write 78 in words.|Seventy-eight.
Write the next three numbers after 57.|58, 59, 60.
Draw three groups of two dots. How many dots?|●●  ●●  ●● makes 6 dots.
A bus has 19 people. At a stop 8 get off and 6 get on. Show your steps.|19 − 8 = 11. Then 11 + 6 = 17 people.
Make ₹30 in three different ways with ₹5, ₹10 or ₹20.|₹20 + ₹10. Three ₹10 notes. Six ₹5 coins.`,
`Which animal gives us wool?|Sheep,Lion,Horse
Which is a water vehicle?|Boat,Bus,Train
Which is a root we eat?|Carrot,Apple,Pea
Which animal has feathers?|Hen,Dog,Goat
What protects us from rain?|Umbrella,Notebook,Plate
Which is a sense organ?|Ear,Shirt,Hair clip
We hear with our ___.|ears
A young cat is a ___.|kitten
A bird builds a ___ for its eggs.|nest
A doctor works in a ___ (hospital or farm).|hospital
We taste food with our ___.|tongue/tongues
The sun rises in the ___.|east
Name two animals that live in water.|Fish and dolphins.
Name two things made from wood.|A table and a chair.
How do you help your family at home?|I put away my toys and water plants.
Name two ways to travel by road.|Bus and car.
Describe three ways to keep a classroom clean.|Use the bin. Wipe the board. Put books on shelves.
Write three ways trees help us.|Trees give fruit, shade and homes to birds.`,
`Which device plays sound?|Speaker,Mouse,Printer
Which device records sound?|Microphone,Monitor,Keyboard
What moves when you move a mouse on the desk?|Pointer,Desk,Monitor
Which tool draws freehand lines?|Pencil,Fill,Eraser
Which device prints on paper?|Printer,Mouse,Keyboard
Which key can you hold to type a capital letter?|Shift,Enter,Spacebar
To remove the letter before the cursor press ___.|backspace
A keyboard is an ___ device. (input/output)|input
A monitor is an ___ device. (input/output)|output
To colour a closed shape use the ___ tool. (Fill/Zoom)|fill
Pressing a mouse button once is a single ___.|click
A set of instructions in order is an ___.|algorithm
Name two input devices.|Keyboard and mouse.
How does a mouse help you draw?|I hold the mouse button and drag to draw a line.
What is a file?|A saved item such as a drawing or story.
Name two things you can do on a computer.|Draw pictures and type stories.
Write steps to draw a sun in a drawing program.|Make a circle. Fill it yellow. Draw lines around it for rays.
Describe three computer parts you use to write a story and put it on paper.|I type with a keyboard. The monitor shows the story. A printer puts it on paper.`,
`Which row shows tens on our frame?|Top,Bottom,Neither
How many ones equal a ten?|10,2,5
Which number has no ones?|50,15,51
One tens bead and six ones make what?|16,61,7
What is 8 + 7?|15,14,16
Remove one ten from 37. What is left?|27,36,17
4 tens and 9 ones make ___.|49
Move 3 more ones left from 25. The result is ___.|28
17 − 9 = ___|8/eight
40 + 20 = ___|60
How many tens are in 82? ___|8/eight
7 + 6 = ___|13
How do you change 21 into 31?|Move one more tens bead left.
Show 70 on the frame.|Slide 7 tens left and leave all ones on the right.
What changes when you subtract 3 from 29?|Slide three ones right. The frame reads 26.
How many ones will complete a ten from 6?|Four more ones.
Show 46 + 7 with a trade.|Add 4 to make ten ones. Trade for one ten. Add 3 ones. The result is 53.
Show 51 − 4 in parts.|Remove 1 to reach 50. Trade one ten for ten ones. Remove 3 ones. The result is 47.`
].map(x=>x.split('\n').map(y=>y.split('|')))
const types=['Multiple choice','Fill in the blank','Short answer','Long answer'],marks=[2,2,4,7]
function paper(s,n){
 let seed=8901+s*97+n*523
 function mix(a){a=a.slice();for(let i=a.length-1;i>0;i--){seed=seed*16807%2147483647;let j=seed%(i+1);[a[i],a[j]]=[a[j],a[i]]}return a}
 return [6,4,4,2].flatMap((count,t)=>{
 let pos=3+t*2,pool=units[s].map(r=>r.slice(pos,pos+2)).concat(extra[s].slice([0,6,12,16][t],[6,12,16,18][t]))
 return mix(pool).slice(0,count).map(([q,a])=>({q,t,a:t?a:a.split(',')[0],choices:t?[]:mix(a.split(','))}))
 })
}
