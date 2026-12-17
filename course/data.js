/* AeroGuard Private Pilot online course: outline and lesson content.
   Lesson text is built from the AeroGuard PPL PowerPoints (Piper Archer III only) with callouts from the Archer AOM.
   Figures are from the PowerPoints (FAA Pilot's Handbook of Aeronautical Knowledge, FAA-H-8083-25C) and the AeroGuard decks.
   Block types: p (paragraph, html), fig (src, cap), tbl (head, rows), aom (x, ref), key (x), ask (q, a), list (items).
   Check questions use the same format as the homework page: {n,t,o:[options],a:index} or numeric {n,t,k:{v,tol,u}}. */
window.COURSE={
 title:'Private Pilot Ground Course',
 blocks:[
  {id:1,title:'Block 1 · Aircraft systems',lessons:[
   {id:'1.1',title:'Aircraft Systems I',sub:'Engines, ignition, fuel, induction and oil',min:60,ready:true},
   {id:'1.2',title:'Aircraft Systems II',sub:'Controls, electrical and environmental'},
   {id:'1.3',title:'Aircraft Systems III',sub:'Pitot-static instruments',min:45,ready:true},
   {id:'1.4',title:'Aircraft Systems IV',sub:'Gyroscopic instruments and compass'}]},
  {id:2,title:'Block 2 · Airplane, airports and airspace',lessons:[
   {id:'2.5',title:'Aircraft Airworthiness',sub:'Documents and inspections'},
   {id:'2.6',title:'Airport Operations',sub:'Signs, markings and lighting'},
   {id:'2.7',title:'National Airspace System',sub:'Classes, equipment and communications'},
   {id:'2.8',title:'Use of Aeronautical Charts',sub:'Sectional charts'}]},
  {id:3,title:'Block 3 · Weather',lessons:[
   {id:'3.9',title:'Weather Theory I',sub:'Atmosphere, wind and clouds'},
   {id:'3.10',title:'Weather Theory II',sub:'Fronts, icing and thunderstorms'},
   {id:'3.11',title:'Weather Products I',sub:'Briefings, METAR and TAF'},
   {id:'3.12',title:'Weather Products II',sub:'NOTAMs, advisories and PIREPs'}]},
  {id:4,title:'Block 4 · Aerodynamics and performance',lessons:[
   {id:'4.13',title:'Principles of Flight I',sub:'Lift, drag and the four forces'},
   {id:'4.14',title:'Principles of Flight II',sub:'Stability and left-turning tendencies'},
   {id:'4.15',title:'Principles of Flight III',sub:'Maneuvering forces and load factor'},
   {id:'4.16',title:'Aircraft Performance',sub:'Factors, charts and weight and balance'}]},
  {id:5,title:'Block 5 · Regulations and the pilot',lessons:[
   {id:'5.17',title:'Pilot Privileges and Limitations',sub:'Certificates and medicals'},
   {id:'5.18',title:'Federal Aviation Regulations',sub:'Part 91 general operating rules'},
   {id:'5.19',title:'Aeronautical Decision Making',sub:'Risk and judgment'},
   {id:'5.20',title:'Aeromedical Factors',sub:'Hypoxia, illusions and fitness'}]},
  {id:6,title:'Block 6 · Navigation and flight planning',lessons:[
   {id:'6.21',title:'Aircraft Navigation',sub:'Pilotage, dead reckoning, VOR and GPS'},
   {id:'6.22',title:'Flight Planning I',sub:'The VFR navigation log'}]}
 ],
 pass:80,
 L:{
 '1.1':{
  objectives:['Decode the Archer engine designation and describe how its engine is built and cooled','Explain the four-stroke cycle','Explain dual magneto ignition, the mag check and the P-lead','Recognize detonation and pre-ignition and prevent them','Describe the Archer fuel system, fuel grades and contamination','Explain carburetor ice, fuel injection, the mixture control and the oil system'],
  intro:'You do not need to be a mechanic. You need to understand the engine well enough to prevent problems on the ground and to recognize them in the air, where you cannot pull over. A car engine and an airplane engine work the same way at heart. This lesson is about what is different, and why it matters.',
  sections:[
  {id:'a',title:'Engine basics',blocks:[
   {t:'p',x:'Piper Archer III engines are <b>four-cylinder, horizontally opposed, air-cooled, direct-drive</b> Lycomings rated at <b>180 horsepower at 2,700 RPM</b>, turning a fixed-pitch propeller. Read an engine designation from left to right: in <b>O-360</b>, the <b>O</b> means opposed and <b>360</b> is the total displacement in cubic inches (about 90 per cylinder). An <b>I</b> in front of the O (IO-360) means fuel injected.'},
   {t:'aom',x:'The Archer III is a four-cylinder, direct-drive, horizontally opposed engine rated at 180 hp at 2,700 RPM with a fixed-pitch aluminum propeller. Some fleet aircraft are fuel injected (the carburetor is replaced by a fuel injector and the carb heat control by an alternate air control). The POH and engine data plate are the authority for the airplane you are flying.',ref:'AOM Sec 7, pp. 3 and 5'},
   {t:'fig',src:'img/l11-opposed.jpg',cap:'Opposed cylinders: high power for the weight, a slim frontal area and easy cooling. This is why light airplanes use them. (PHAK)'},
   {t:'p',x:'<b>The four-stroke cycle</b> is "suck, squeeze, bang, blow". Each cylinder fires once every two crankshaft revolutions, so a four-cylinder engine gives two power strokes per revolution.'},
   {t:'fig',src:'img/l11-4stroke.jpg',cap:'Intake (piston down, intake valve open), compression (both valves closed, piston up), power (spark ignites the mixture, expanding gas pushes the piston down), exhaust (exhaust valve open, piston pushes burned gas out). (PHAK)'},
   {t:'fig',src:'img/l11-cyl.jpg',cap:'Cylinder components you will hear named on preflight and in maintenance discussions. (PHAK)'},
   {t:'p',x:'<b>Cooling.</b> The engine is air-cooled. Fins add surface area to shed heat, and baffles and seals force air around every cylinder. Oil carries internal heat to the oil cooler. The pilot helps with airspeed in the climb, a rich mixture and short ground runs. Cooling is worst at full power and low airspeed on a hot day, which is exactly when detonation is most likely.'},
   {t:'fig',src:'img/l11-baffle.jpg',cap:'Baffles and seals direct cooling air around every cylinder. A missing or damaged seal is a preflight discrepancy.'},
   {t:'ask',q:'Why does an air-cooled engine run hotter in a long, steep climb at Vx than in a cruise climb at a higher airspeed, even at the same power setting?',a:'Less airflow through the cowling. Cooling depends on air moving past the fins, so low airspeed with high power means less air carrying away more heat. A cruise climb (higher airspeed, lower pitch) keeps temperatures in the green.'}]},
  {id:'b',title:'Ignition system',blocks:[
   {t:'p',x:'Archer engines use <b>spark ignition</b>: two spark plugs per cylinder, each fed by a different magneto. If one fails the other keeps the engine running, and with both working the two flame fronts burn the mixture more completely.'},
   {t:'p',x:'A <b>magneto</b> is an engine-driven generator with its own rotating magnet, so it works with <b>no help from the battery or alternator</b>. If the electrical system fails completely, the engine keeps running. The ignition switch positions are OFF (both mags grounded), R (right mag only), L (left mag only), BOTH (normal operation) and START (starter engaged).'},
   {t:'fig',src:'img/l11-mag.jpg',cap:'Dual magneto ignition system: each magneto fires one plug in every cylinder. (PHAK)'},
   {t:'key',x:'<b>The P-lead.</b> Magnetos make spark whenever the engine turns. The switch turns a magneto "off" by grounding it through the P-lead. A broken P-lead means a <b>hot mag</b>: it can fire with the switch OFF if someone moves the propeller. Treat every propeller as live.'},
   {t:'tbl',head:['Mag check (Archer III)','Limit'],rows:[['Check at','2,000 RPM'],['Maximum drop, either magneto','175 RPM'],['Maximum difference between magnetos','50 RPM']]},
   {t:'aom',x:'The ground check sets the throttle to 2,000 RPM. The maximum allowable drop is 175 RPM for a single magneto and a 50 RPM difference between magnetos.',ref:'AOM Sec 4.1, pp. 25 to 26'},
   {t:'p',x:'A small drop is normal. It proves the other magneto is grounded and this one works. A big drop or a rough engine means a fouled plug or a magneto problem: clear it per the POH or do not fly.'},
   {t:'ask',q:'During the mag check you move the switch from BOTH to R (left mag off) and the RPM does not change at all. What does this tell you, and can you go?',a:'Something is wrong, so no flight. Either the left mag is not being grounded (broken P-lead or switch, a hot mag) or it was not firing to begin with. Check L: if the engine quits or runs very rough, the left mag is dead. Either way, maintenance.'},
   {t:'p',x:'<b>Abnormal combustion.</b> <b>Detonation</b> is an explosive, uncontrolled burn of the mixture that creates extreme heat and pressure and can destroy a piston, cylinder or valve. <b>Pre-ignition</b> is the mixture lighting early from a hot spot (carbon, a cracked plug) before the spark. Causes of detonation are a fuel grade that is too low, running lean at high power, high manifold pressure with low RPM, and steep climbs or long ground operations. If you suspect it (high cylinder head temperature, rough running): <b>mixture rich, nose down, airspeed up, power back.</b>'},
   {t:'fig',src:'img/l11-deton.jpg',cap:'Normal combustion compared with detonation. (PHAK)'}]},
  {id:'c',title:'Fuel system',blocks:[
   {t:'p',x:'The Archer is a low-wing airplane. The tanks sit below the engine, so fuel has to be pumped: an <b>engine-driven pump</b> does the work and an <b>electric auxiliary pump</b> backs it up. A high-wing airplane can use gravity feed instead.'},
   {t:'fig',src:'img/l11-pump.jpg',cap:'A fuel-pump system: engine-driven pump plus an electric auxiliary pump. (PHAK)'},
   {t:'aom',x:'Fuel is stored in two 25 gallon tanks (24 usable), one in each wing leading edge. The electric pump should be on for all takeoffs and landings and when switching tanks. The fuel drains are opened and the strainer drained before the first flight of the day. To move the selector to OFF, depress the button on the cover and hold it while moving the handle.',ref:'AOM Sec 7, p. 10'},
   {t:'key',x:'<b>If fuel pressure drops, turn the aux pump ON.</b> Never run a tank dry on purpose: air in the lines can make a restart difficult or impossible. Gauges are approximate, so always look in the tanks.'},
   {t:'p',x:'<b>Fuel grades.</b> Both approved fuels are <b>100LL (blue)</b> and <b>100 (green)</b>. If the right grade is not available, use the next higher grade, never lower, and never Jet-A. Jet-A in a spark-ignition piston engine causes detonation and engine failure.'},
   {t:'fig',src:'img/l11-grades.jpg',cap:'Fuel grade colors. Avgas 100LL is blue. (PHAK)'},
   {t:'p',x:'<b>Water is the number one contaminant.</b> It sinks to the bottom of the tank, so sample every drain. Smell it, look at it and check the color: clear or wrong-colored fuel in a piston airplane is a no-go. Filling the tanks after the last flight limits condensation.'},
   {t:'fig',src:'img/l11-sample.jpg',cap:'Water in a fuel sample sinks to the bottom of the cup. (PHAK)'},
   {t:'ask',q:'The fuel truck is out of 100LL. The FBO offers 100 (green) or Jet-A. What can you use, and what is the risk of the wrong choice?',a:'100 (green) is fine. Never Jet-A. Use the same or next higher grade: avgas 100 has the same anti-knock rating with more lead (more plug fouling, but safe). Jet-A causes detonation and engine failure.'}]},
  {id:'d',title:'Induction and mixture',blocks:[
   {t:'p',x:'In a <b>float-type carburetor</b>, a float and needle valve keep the fuel level steady. Air speeds up through the venturi, pressure drops (Bernoulli), and fuel is drawn out of the nozzle. The throttle valve controls power and the mixture needle meters the fuel.'},
   {t:'fig',src:'img/l11-carb.jpg',cap:'Float-type carburetor. The same pressure drop that pulls fuel out of the nozzle also cools the air, which is where carb ice starts. (PHAK)'},
   {t:'key',x:'<b>Carburetor ice</b> can form even on a warm day. Fuel vaporization and the venturi pressure drop can cool the air by 60 to 70°F. It is most likely with outside air below 70°F and relative humidity above 80%, but possible up to 100°F at 50% humidity. Low-power descents are classic carb-ice conditions. The first sign is an RPM drop, then roughness.'},
   {t:'fig',src:'img/l11-carbice.jpg',cap:'Ice forms on the venturi and throttle valve and restricts the flow. (PHAK)'},
   {t:'fig',src:'img/l11-icechart.jpg',cap:'Carburetor icing probability chart. (PHAK)'},
   {t:'aom',x:'Carburetor ice can form at -5 °C to 20 °C (23 °F to 68 °F) in moist conditions, even in summer. Memory items for suspected carb ice: carburetor heat ON and mixture adjust for smoothness. Heat stays on until RPM increases and the aircraft is out of icing conditions. Partial carb heat may be worse than none because it can melt ice that then refreezes in the intake, so use full heat and return to full cold when the ice is gone.',ref:'AOM Sec 3.1, pp. 11 to 12'},
   {t:'tbl',head:['Apply full carb heat','RPM does this'],rows:[['No ice present','Drops, then stays low'],['Ice present','Drops, may run rough, then rises'],['Carb heat removed (ice gone)','Rises above the earlier value']]},
   {t:'p',x:'<b>Why RPM drops:</b> carb heat sends warm, less dense, unfiltered air through a shroud around the exhaust. The mixture gets richer. If ice was present, melting ice can make the engine run rougher before it gets better, so give it time.'},
   {t:'p',x:'<b>Fuel injection</b> sends fuel directly to the cylinders. It brings far less induction icing, even fuel distribution and easy cold starts, but harder hot starts and vapor lock on hot days. Fuel injection is not ice-proof: if the filter ices over, the <b>alternate air</b> control opens to unfiltered air inside the cowling. The alternate air source is heated but not filtered, so always use the primary source for takeoff.'},
   {t:'fig',src:'img/l11-fi.jpg',cap:'Fuel injection system on a Lycoming engine. (PHAK)'},
   {t:'p',x:'<b>Mixture.</b> The fuel system is calibrated for sea-level air. As you climb the air thins, so without leaning the mixture gets too rich: rough running, fouled plugs, less power. <b>Climbing: lean as needed. Descending: enrich. Full rich before landing.</b> Too lean at high power risks high temperatures and detonation.'},
   {t:'aom',x:'The throttle lever adjusts engine RPM and the mixture lever adjusts the air to fuel ratio. The engine is shut down by placing the mixture control in full lean (idle cut-off). The carburetor heat lever is placarded ON (down), OFF (up).',ref:'AOM Sec 7, p. 9'},
   {t:'ask',q:'You are descending at idle into a warm, humid airport. The RPM has dropped more than you expected and the engine sounds slightly rough. What do you suspect, what do you do and what should you expect to see?',a:'Carburetor ice. Full carb heat now. RPM drops further at first and may get rougher as the ice melts, then gradually rises. Leave heat on until you are clear of icing conditions.'}]},
  {id:'e',title:'Oil and turbocharging',blocks:[
   {t:'p',x:'Oil does four jobs: it <b>lubricates</b>, <b>cools</b> (key in an air-cooled engine), <b>seals</b> between piston and cylinder, and <b>cleans</b> by carrying dirt to the filter. Archer engines are <b>wet sump</b>: the oil lives in the bottom of the engine and you check it with the dipstick.'},
   {t:'fig',src:'img/l11-oil.jpg',cap:'Wet-sump oil system. (PHAK)'},
   {t:'tbl',head:['Archer III oil limits','Value'],rows:[['Capacity','8 quarts'],['AeroGuard minimum before flight','6 quarts (maximum 8)'],['Oil pressure, green arc','55 to 95 psi'],['Oil pressure red lines','25 psi minimum, 115 psi maximum'],['Oil temperature, green arc','100 to 245 °F (245 °F is the red line)']]},
   {t:'aom',x:'Check the oil quantity: minimum 6 quarts, maximum 8 quarts. Green arc oil pressure is 55 to 95 psi. The oil pressure red lines are 25 psi minimum and 115 psi maximum. After engine start, adjust to 1,000 RPM as soon as practicable and check for positive oil pressure. With low oil pressure and high oil temperature, land as soon as possible.',ref:'AOM Sec 2, p. 10; Sec 4.1, pp. 14 and 21; Sec 3.2, p. 18'},
   {t:'key',x:'<b>Falling oil pressure with rising oil temperature</b> means an oil leak until proven otherwise. Reduce power if able, richen, increase airspeed for cooling and head for the nearest suitable airport.'},
   {t:'p',x:'<b>Superchargers and turbochargers</b> compress intake air so an engine can make sea-level power at altitude. A supercharger is driven by the engine and costs power. A turbocharger is driven by exhaust gas and is more efficient. The <b>critical altitude</b> is the highest altitude where the engine still makes its rated power. The Archer is <b>normally aspirated</b>, so it begins losing power the moment you leave the ground.'},
   {t:'fig',src:'img/l11-turbo.jpg',cap:'Turbocharger system, for comparison. The Archer does not have one. (PHAK)'},
   {t:'p',x:'<b>Ceilings:</b> the <b>service ceiling</b> is the altitude where the airplane can still climb 100 feet per minute at its best-rate speed. The <b>absolute ceiling</b> is where it cannot climb at all.'},
   {t:'ask',q:'In cruise your oil temperature is creeping toward the red line while oil pressure is slowly dropping. Name two possible causes and what you would do.',a:'Likely oil loss: a leak or a cap left off is the big one, less likely a failing pump or gauge. Land as soon as possible: reduce power if able, richen, increase airspeed for cooling, head for the nearest suitable airport and plan for an engine failure.'}]}
  ],
  summary:['IO-360: injected, opposed, 360 cubic inches. Four strokes: intake, compression, power, exhaust.','Two magnetos make their own spark. A broken P-lead means a hot mag: every propeller is live.','Mag check at 2,000 RPM: 175 RPM max drop, 50 RPM max difference.','Detonation: wrong grade, too lean, too hot. Fix: rich, nose down, airspeed up, power back.','Archer fuel: engine-driven pump plus an electric aux pump. 100LL (blue) or 100 (green), never lower, never Jet-A. Sample every drain.','Carb ice: possible well above freezing. Full carb heat, RPM drops then rises.','Climb: lean as needed. Descent: enrich. Oil lubricates, cools, seals and cleans: 55 to 95 psi, red line 245 °F.'],
  check:[
   {n:1,t:'What does the "I" in an engine designation like IO-360 mean?',o:['Inverted cylinders','Fuel injected','Intercooled','Ignition by compression'],a:1},
   {n:2,t:'If the aircraft electrical system (battery and alternator) fails completely in flight, what happens to a magneto-ignition engine?',o:['It stops immediately','It keeps running, because the magnetos generate their own spark','It runs on one cylinder bank only','It keeps running only with the aux fuel pump on'],a:1},
   {n:3,t:'During the Archer mag check at 2,000 RPM, what is the maximum allowed RPM drop on a single magneto?',k:{v:175,tol:0,u:'RPM'}},
   {n:4,t:'Which fuel may you use if 100LL is not available?',o:['Jet-A','Automotive gasoline','Avgas 100 (green)','Avgas 80 (red)'],a:2},
   {n:5,t:'On a descent at idle into warm, humid air your RPM drops and the engine runs rough. What is your first action?',o:['Lean the mixture','Apply full carburetor heat','Turn the electric fuel pump off','Apply partial carburetor heat'],a:1},
   {n:6,t:'Oil pressure is falling while oil temperature is rising toward the red line. What is the most likely cause and the right response?',o:['A faulty gauge: continue the flight','An oil leak: reduce power if able and land as soon as possible','Detonation: lean the mixture','Carb ice: apply carb heat'],a:1}
  ]},
 '1.3':{
  objectives:['Explain which pressures each pitot-static instrument uses','Read the altimeter and define the five types of altitude','Explain how the VSI works and why it lags','Read the airspeed indicator markings and define IAS, CAS, TAS and groundspeed','Diagnose pitot and static blockages and know the fixes','Explain what the air data computer does in the G1000'],
  intro:'The instruments are easy to read. Knowing how they work is how you catch them when they are wrong. A car measures wheel turns. An airplane has no wheels on the air, so it measures air pressure: still air around the airplane (static) tells it altitude and climb rate, and air rammed into a tube (pitot) tells it airspeed.',
  sections:[
  {id:'a',title:'The altimeter and the pitot-static system',blocks:[
   {t:'fig',src:'img/l13-system.jpg',cap:'The pitot-static system: pitot tube with drain hole and heater, static port, and the alternate static source in the cabin. (PHAK)'},
   {t:'tbl',head:['Instrument','Compares'],rows:[['Altimeter','Static pressure vs sealed wafers'],['Vertical speed indicator (VSI)','Static pressure vs delayed static pressure'],['Airspeed indicator (ASI)','Pitot pressure vs static pressure']]},
   {t:'key',x:'<b>All three instruments use static pressure. Only the airspeed indicator uses pitot pressure.</b> That one fact explains every blockage symptom later in this lesson.'},
   {t:'aom',x:'On the pitot-static mast the forward hole is the pitot, the aft hole is the static drain and the bottom hole is the static port. The alternate static source is set to the 3 o\u2019clock position during the Before Start flow.',ref:'AOM Sec 4.1, pp. 16 and 19'},
   {t:'p',x:'<b>How the altimeter works.</b> Inside the case are sealed aneroid wafers (set to 29.92 in. Hg). As you climb, static pressure falls, the wafers expand and the pointers show a higher altitude. The long pointer reads 100 ft, the short pointer 1,000 ft and the thin needle or triangle 10,000 ft. Each small mark is 20 ft. A crosshatch flag appears below 10,000 ft on some altimeters. The <b>Kollsman window</b> is set with the knob to the current altimeter setting.'},
   {t:'fig',src:'img/l13-alt.jpg',cap:'Sensitive altimeter cutaway. (PHAK)'},
   {t:'fig',src:'img/l13-altface.jpg',cap:'Altimeter face. (PHAK)'},
   {t:'p',x:'<b>Altimeter errors.</b> The altimeter is calibrated to the standard atmosphere (29.92 in. Hg and 15°C at sea level, dropping about 2°C per 1,000 ft). Memory aid: <b>"High to low, hot to cold, look out below."</b> Both put you closer to the ground than the altimeter says.'},
   {t:'fig',src:'img/l13-pressure.jpg',cap:'Pressure error. The pilot departs with 30.15 set and holds 3,500 ft. The setting en route is 29.65 and was not reset, so the airplane is about 500 ft lower than shown.'},
   {t:'p',x:'Rule of thumb: <b>about 1,000 ft of error for each 1 in. Hg you fail to reset</b> (0.10 in. is about 100 ft). Here 30.15 minus 29.65 is 0.50 in. Hg, so about 500 ft low. Reset to the local setting and the altimeter reads about 3,000 ft, so climb back to 3,500.'},
   {t:'fig',src:'img/l13-temp.jpg',cap:'Temperature error. Cold air is denser, so pressure levels squeeze together and the altimeter reads too high.'},
   {t:'p',x:'Temperature error rule of thumb: about <b>4% of your height above the station for every 10°C colder than standard</b>. Example: 4,000 ft above the station and 20°C colder than standard is 8% of 4,000, about 320 ft lower than indicated. The altimeter setting fixes the pressure error but not the temperature error, so add terrain margin on cold days.'},
   {t:'key',x:'<b>14 CFR 91.121:</b> below 18,000 ft MSL set the current reported altimeter setting of a station along your route and within 100 NM. At and above FL180 set 29.92. If no setting is available, set field elevation before departure. Get updates from ATIS, AWOS/ASOS or ATC.'},
   {t:'tbl',head:['Altitude','Means','Use'],rows:[['Indicated','Altimeter with the current setting','Flying'],['True','Above mean sea level (MSL)','Charts, terrain, obstacles'],['Absolute','Above ground level (AGL)','Pattern, terrain clearance'],['Pressure','Above the 29.92 datum','Flight levels, calculations'],['Density','Pressure altitude corrected for temperature','Aircraft performance']]},
   {t:'p',x:'Memory aid: <b>I-TAPD</b> (Indicated, True, Absolute, Pressure, Density). On a hot day density altitude is higher than pressure altitude, so the airplane performs as if it were higher.'},
   {t:'ask',q:'You depart with the altimeter set to 30.15 and fly to an area where the setting is 29.65, without resetting. Your altimeter reads 3,500 ft. About how high are you really, and why does it matter?',a:'About 3,000 ft MSL, which is 500 ft lower. The 0.50 in. Hg difference is about 500 ft. High to low, look out below: you are closer to terrain and obstacles than you think. Reset to the local setting.'}]},
  {id:'b',title:'VSI and airspeed indicator',blocks:[
   {t:'p',x:'<b>The VSI.</b> A diaphragm connected directly to the static line sits in a case that gets static pressure only through a small <b>calibrated leak</b>. In a climb, pressure in the diaphragm drops at once while the case pressure lags, and the difference moves the pointer. That is why the VSI shows a <b>trend</b> immediately but takes <b>6 to 9 seconds</b> to show a stable rate. If it does not read zero on the ground, that reading becomes your zero.'},
   {t:'fig',src:'img/l13-vsi.jpg',cap:'VSI: diaphragm and calibrated leak. (PHAK)'},
   {t:'p',x:'<b>The airspeed indicator</b> is a differential pressure gauge. Pitot (ram) pressure goes into a diaphragm and static pressure fills the case around it. The faster you fly, the more the diaphragm expands.'},
   {t:'fig',src:'img/l13-asi.jpg',cap:'Airspeed indicator internals. (PHAK)'},
   {t:'tbl',head:['Marking','Meaning','Archer III'],rows:[['White arc','Flap operating range, VSO to VFE','45 to 102 KIAS'],['Green arc','Normal operating range, VS1 to VNO','50 to 125 KIAS'],['Yellow arc','Smooth air only, VNO to VNE','125 to 154 KIAS'],['Red line','VNE, never exceed','154 KIAS']]},
   {t:'aom',x:'VNE is 154 KIAS (red radial line). VNO is 125 KIAS, the top of the green arc, which may be exceeded only in smooth air. VFE is 102 KIAS, the top of the white arc. VS1 is 50 KIAS and VSO is 45 KIAS.',ref:'AOM Sec 2, pp. 7 to 8'},
   {t:'p',x:'VA, VX and VY are not marked on the airspeed indicator. Know them from the POH.'},
   {t:'tbl',head:['Airspeed','What it is'],rows:[['IAS','Indicated: read it off the gauge'],['CAS','IAS plus position and instrument error (largest slow and at high angle of attack)'],['TAS','CAS corrected for temperature and pressure (density altitude)'],['GS','Groundspeed: TAS corrected for wind']]},
   {t:'key',x:'<b>Rule of thumb: TAS is about CAS plus 2% per 1,000 ft.</b> 100 KCAS at 5,000 ft is about 110 KTAS. Fly by IAS (stall speeds do not change with altitude in IAS) and plan with TAS and groundspeed.'},
   {t:'ask',q:'You are planning a flight at 7,500 ft and the POH cruise table gives 115 KCAS. About what true airspeed should you plan, and why will the ASI still read about 115?',a:'About 132 KTAS: 2% times 7.5 is 15%, and 115 times 1.15 is about 132 kt. The ASI measures dynamic pressure, which is lower in thinner air, so it shows about CAS while you are actually moving faster through the air.'}]},
  {id:'c',title:'Blockages',blocks:[
   {t:'p',x:'<b>Pitot blockage</b> affects only the airspeed indicator. There are two ways to fail.'},
   {t:'tbl',head:['','Ram air blocked, drain open','Ram air and drain both blocked'],rows:[['ASI shows','Drops toward zero','Acts like an altimeter'],['In a climb','Zero','Increases (false)'],['In a descent','Zero','Decreases (false)'],['Altimeter and VSI','Normal','Normal']]},
   {t:'fig',src:'img/l13-pitot1.jpg',cap:'Ram air blocked, drain hole open: the ASI reads zero. (PHAK)'},
   {t:'fig',src:'img/l13-pitot2.jpg',cap:'Ram air and drain hole both blocked: pressure is trapped and the ASI acts like an altimeter. (PHAK)'},
   {t:'key',x:'<b>Fix:</b> pitot heat ON and fly known pitch and power settings. If your airspeed is climbing while you climb, do not chase it: that is a fully blocked pitot system.'},
   {t:'aom',x:'Pitot blockage makes the ASI behave like an altimeter: it increases in a climb and decreases in a descent. AeroGuard requires pitot heat on when operating at 10 °C and below in any form of visible moisture. The heated pitot switch should be on before entering areas where icing may be encountered.',ref:'AOM Sec 7, p. 21; Sec 2, p. 9'},
   {t:'p',x:'<b>Static blockage</b> affects all three instruments.'},
   {t:'tbl',head:['Instrument','Static blocked','On alternate static'],rows:[['Altimeter','Frozen at the blockage altitude','Reads higher'],['VSI','Zero','Brief climb, then normal'],['Airspeed','Low in a climb, high in a descent','Reads higher']]},
   {t:'fig',src:'img/l13-static.jpg',cap:'Static port blocked. (PHAK)'},
   {t:'aom',x:'With the alternate static source the instruments use cabin air. The placard says to pull aft to open it with all cabin vents and the storm window closed and the heater and defroster open. If there is no alternate source, break the VSI glass.',ref:'AOM Sec 7, p. 21; Sec 2, p. 22'},
   {t:'ask',q:'In level cruise the altimeter seems stuck and the VSI stays at zero during a climb. How can you tell whether it is a static blockage or an instrument failure?',a:'Open the alternate static source. If the altimeter and VSI come alive (with a small error), it was a static blockage. If not, suspect the instrument or, in the G1000, compare with the standby altimeter and look for a red X.'}]},
  {id:'d',title:'The air data computer',blocks:[
   {t:'p',x:'In a G1000 airplane an <b>air data computer (ADC)</b> takes pitot pressure, static pressure and outside air temperature and computes airspeed, altitude, vertical speed and OAT. It sends digital data to the PFD, the autopilot and the transponder. It is more accurate than steam gauges, has fewer moving parts and monitors itself.'},
   {t:'fig',src:'img/l13-tape.jpg',cap:'G1000 altitude tape and vertical speed indicator. (PHAK)'},
   {t:'fig',src:'img/l13-adcfail.jpg',cap:'ADC failure: red X on airspeed, altitude and vertical speed. Use the standby instruments. (PHAK)'},
   {t:'key',x:'<b>The computer knows when it is broken. It does not know when the tube is plugged.</b> It uses the same pitot tube and static ports, so a blocked port fools the ADC just like a steam gauge. A blockage gives wrong numbers with no red X. Cross-check the standby instruments, GPS groundspeed and altitude, and pitch and power.'},
   {t:'ask',q:'In cruise on a cold, wet day the G1000 airspeed tape slowly drops to zero. There is no red X and no alert. GPS groundspeed is steady at 110 kt and the altitude is steady. What is going on?',a:'An iced pitot tube with the drain hole open. Pitot heat ON. The ADC is faithfully computing a bad pressure, so there is no red X. Altitude is fine because static works. Hold pitch and power and let the pitot heat clear it.'}]}
  ],
  summary:['Altimeter: static vs sealed wafers. Long 100, short 1,000, thin 10,000. 91.121: setting from a station within 100 NM.','High to low, hot to cold, look out below. About 1,000 ft per 1 in. Hg.','I-TAPD: Indicated, True, Absolute, Pressure, Density.','VSI: calibrated leak, 6 to 9 second lag. ASI: pitot vs static. White, green, yellow, red line.','IAS to CAS to TAS to GS. TAS is about CAS plus 2% per 1,000 ft.','All three instruments use static. Only the ASI uses pitot.','Pitot blocked: pitot heat. Static blocked: alternate static. The ADC cannot detect a blocked tube.'],
  check:[
   {n:1,t:'Which pitot-static instruments use static pressure?',o:['Only the altimeter','Only the altimeter and VSI','Only the airspeed indicator','The altimeter, VSI and airspeed indicator'],a:3},
   {n:2,t:'You depart with 30.15 set, hold 3,500 ft indicated and fly into an area where the altimeter setting is 29.65 without resetting. What is your approximate true altitude?',k:{v:3000,tol:50,u:'ft MSL'}},
   {n:3,t:'The POH cruise table gives 115 KCAS at 7,500 ft. Using the 2% per 1,000 ft rule of thumb, about what true airspeed should you plan?',k:{v:132,tol:2,u:'KTAS'}},
   {n:4,t:'In a climb your airspeed indicator keeps increasing while the altimeter and VSI look normal. What is the most likely cause?',o:['Static port blocked','Pitot tube and drain hole both blocked','Air data computer failure','Pitot tube blocked but drain hole open'],a:1},
   {n:5,t:'The altimeter is frozen and the VSI reads zero in a climb. What is your first action?',o:['Turn pitot heat on','Break the altimeter glass','Open the alternate static source','Reset the altimeter setting'],a:2},
   {n:6,t:'On a cold day your altimeter is set correctly to the local altimeter setting. Flying into colder-than-standard air, what happens to your true altitude compared with the indicated altitude?',o:['True altitude is higher than indicated','True altitude is lower than indicated','They stay equal because the setting corrects it','The error cannot be predicted'],a:1}
  ]}
 }
};
